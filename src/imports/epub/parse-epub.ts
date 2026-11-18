import { XMLParser } from 'fast-xml-parser';
import JSZip from 'jszip';

import {
  countWords,
  htmlToPlainText,
  normalizePlainText,
  stripTags,
} from './text';
import type { ParsedEpub, ParsedEpubChapter } from './types';

/* =========================================================
   Đọc cấu trúc EPUB: container.xml → OPF (manifest + spine)
   → mục lục (NCX của EPUB2 hoặc nav của EPUB3) → nội dung từng chương.
   Toàn bộ hàm này chạy trong worker thread nên không chặn API.
   ========================================================= */

export interface ParseEpubOptions {
  maxChapters: number;
  // Cắt bớt nội dung từng chương để tránh file lỗi làm phình bộ nhớ
  maxChapterChars: number;
}

type XmlNode = Record<string, unknown>;

interface ManifestItem {
  href: string;
  mediaType: string;
  properties: string;
}

const xml = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  removeNSPrefix: true,
  trimValues: true,
  parseTagValue: false,
  parseAttributeValue: false,
  isArray: (name) => ['item', 'itemref', 'rootfile', 'navPoint', 'pageTarget'].includes(name),
});

function asArray<T>(value: T | T[] | undefined | null): T[] {
  if (value === undefined || value === null) return [];
  return Array.isArray(value) ? value : [value];
}

function asNode(value: unknown): XmlNode {
  return typeof value === 'object' && value !== null ? (value as XmlNode) : {};
}

/** Lấy text của một node XML (có thể là string, number hoặc { "#text": ... }). */
function textOf(value: unknown): string {
  if (typeof value === 'string') return value;
  if (typeof value === 'number') return String(value);
  if (Array.isArray(value)) return textOf(value[0]);
  if (typeof value === 'object' && value !== null) {
    const node = value as XmlNode;
    return textOf(node['#text'] ?? node['@_id'] ?? '');
  }
  return '';
}

function dirname(path: string): string {
  const index = path.lastIndexOf('/');
  return index === -1 ? '' : path.slice(0, index);
}

/** Ghép đường dẫn tương đối của EPUB (có xử lý "..", "./", "#fragment"). */
function resolvePath(baseDir: string, relative: string): string {
  const clean = relative.split('#')[0].replace(/^\.\//, '');
  const segments = `${baseDir ? `${baseDir}/` : ''}${clean}`.split('/');
  const out: string[] = [];

  for (const segment of segments) {
    if (!segment || segment === '.') continue;
    if (segment === '..') {
      out.pop();
      continue;
    }
    out.push(segment);
  }

  return out.join('/');
}

/** Đọc file trong zip, chịu được EPUB ghi sai hoa/thường đường dẫn. */
async function readZipText(zip: JSZip, path: string): Promise<string | null> {
  const direct = zip.file(path);
  if (direct) return direct.async('string');

  const lower = path.toLowerCase();
  const matched = Object.keys(zip.files).find(
    (name) => name.toLowerCase() === lower && !zip.files[name].dir,
  );

  return matched ? zip.files[matched].async('string') : null;
}

function readContainerRootPath(containerXml: string): string | null {
  const parsed = xml.parse(containerXml) as XmlNode;
  const rootfiles = asArray(
    asNode(asNode(parsed.container).rootfiles).rootfile as XmlNode | XmlNode[] | undefined,
  );
  const fullPath = rootfiles
    .map((rootfile) => textOf(rootfile['@_full-path']))
    .find((value) => value.trim().length > 0);

  return fullPath ?? null;
}

function readMetadata(metadataNode: unknown) {
  const metadata = asNode(metadataNode);
  const title =
    stripTags(textOf(metadata.title)) ||
    stripTags(textOf(metadata['dc:title'])) ||
    '';
  const author =
    stripTags(textOf(metadata.creator)) ||
    stripTags(textOf(asArray(metadata.creator)[0])) ||
    '';
  const language = stripTags(textOf(metadata.language));
  const publisher = stripTags(textOf(metadata.publisher));

  return { title, author, language, publisher };
}

/** Mục lục EPUB2 (toc.ncx): href (bỏ #fragment) → tiêu đề chương. */
function readNcxTitles(ncxXml: string, opfDir: string): Map<string, string> {
  const titles = new Map<string, string>();

  try {
    const parsed = xml.parse(ncxXml) as XmlNode;
    const navMap = asNode(asNode(parsed.ncx).navMap);

    const walk = (points: unknown[]) => {
      for (const raw of points) {
        const point = asNode(raw);
        const src = textOf(asNode(point.content)['@_src']);
        const label = stripTags(textOf(asNode(point.navLabel).text));

        // Mục lục lồng nhau có thể trỏ cùng file (kèm #fragment): giữ nhãn đầu tiên
        if (src) {
          const href = resolvePath(opfDir, src);
          if (!titles.has(href) || !titles.get(href)) titles.set(href, label);
        }

        walk(asArray(point.navPoint as XmlNode | XmlNode[] | undefined));
      }
    };

    walk(asArray(navMap.navPoint as XmlNode | XmlNode[] | undefined));
  } catch {
    // NCX hỏng: bỏ qua, tiêu đề sẽ lấy theo thẻ h1/h2 của từng chương
  }

  return titles;
}

/** Mục lục EPUB3 (nav.xhtml): href → tiêu đề chương. */
function readNavTitles(navHtml: string, opfDir: string): Map<string, string> {
  const titles = new Map<string, string>();
  const navBlock = /<nav\b[^>]*(?:epub:type|role)\s*=\s*"([^"]*toc[^"]*)"[^>]*>([\s\S]*?)<\/nav>/i;
  const scope = navBlock.exec(navHtml)?.[2] ?? navHtml;
  const anchor = /<a\b[^>]*href\s*=\s*"([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;

  let match = anchor.exec(scope);
  while (match) {
    const href = match[1];
    const label = stripTags(match[2]);

    if (href && !titles.has(resolvePath(opfDir, href))) {
      titles.set(resolvePath(opfDir, href), label);
    }

    match = anchor.exec(scope);
  }

  return titles;
}

function extractBody(html: string): string {
  return /<body\b[^>]*>([\s\S]*?)<\/body>/i.exec(html)?.[1] ?? html;
}

function readHeadingTitle(bodyHtml: string): string {
  const heading = /<h[12]\b[^>]*>([\s\S]{1,400}?)<\/h[12]>/i.exec(bodyHtml)?.[1];
  if (heading) {
    const text = stripTags(heading);
    if (text.length <= 200) return text;
  }

  const titleTag = /<title\b[^>]*>([\s\S]{1,400}?)<\/title>/i.exec(bodyHtml)?.[1];
  return titleTag ? stripTags(titleTag) : '';
}

const comparable = (value: string) =>
  value
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[^\p{L}\p{N} ]/gu, '')
    .trim();

/** Bỏ dòng tiêu đề nằm ngay đầu nội dung để trình đọc không hiện lặp lại. */
function dropLeadingHeading(content: string, title: string): string {
  const [first, ...rest] = content.split('\n\n');

  if (!first || rest.length === 0) return content;

  return comparable(first) === comparable(title) ? rest.join('\n\n').trim() : content;
}

/** "1" / "Chương 12" → tiêu đề dễ đọc; nhãn mục lục quá dài thì cắt bớt. */
function normalizeTitle(raw: string, index: number): string {
  const clean = normalizePlainText(raw).replace(/\s+/g, ' ').slice(0, 200);

  if (!clean) return `Chương ${index}`;
  if (/^\d+[a-zA-Z]?$/.test(clean)) return `Chương ${clean}`;

  return clean;
}

export async function parseEpubBuffer(
  buffer: Buffer,
  options: ParseEpubOptions,
): Promise<ParsedEpub> {
  const startedAt = Date.now();
  const zip = await JSZip.loadAsync(buffer);

  const containerXml = await readZipText(zip, 'META-INF/container.xml');
  if (!containerXml) {
    throw new Error('File EPUB không có META-INF/container.xml');
  }

  const opfPath = readContainerRootPath(containerXml);
  if (!opfPath) {
    throw new Error('Không tìm thấy đường dẫn file OPF trong container.xml');
  }

  const opfXml = await readZipText(zip, opfPath);
  if (!opfXml) {
    throw new Error('Không đọc được file OPF của EPUB');
  }

  const opfDir = dirname(opfPath);
  const parsedOpf = xml.parse(opfXml) as XmlNode;
  const pkg = asNode(parsedOpf.package);
  const metadata = readMetadata(pkg.metadata);

  const manifest = new Map<string, ManifestItem>();
  for (const raw of asArray(asNode(pkg.manifest).item as XmlNode | XmlNode[] | undefined)) {
    const item = asNode(raw);
    const id = textOf(item['@_id']);
    const href = textOf(item['@_href']);

    if (id && href) {
      manifest.set(id, {
        href: resolvePath(opfDir, href),
        mediaType: textOf(item['@_media-type']),
        properties: textOf(item['@_properties']),
      });
    }
  }

  // Tên chương lấy từ mục lục; ưu tiên NCX (EPUB2) rồi tới nav (EPUB3)
  const tocTitles = new Map<string, string>();
  const ncxId = textOf(asNode(pkg.spine)['@_toc']);
  const ncxItem =
    (ncxId ? manifest.get(ncxId) : undefined) ??
    [...manifest.values()].find((item) => item.mediaType.includes('dtbncx'));

  if (ncxItem) {
    const ncxXml = await readZipText(zip, ncxItem.href);
    if (ncxXml) {
      for (const [href, title] of readNcxTitles(ncxXml, opfDir)) {
        tocTitles.set(href, title);
      }
    }
  }

  if (tocTitles.size === 0) {
    const navItem = [...manifest.values()].find((item) =>
      item.properties.split(/\s+/).includes('nav'),
    );
    const navHtml = navItem ? await readZipText(zip, navItem.href) : null;
    if (navHtml) {
      for (const [href, title] of readNavTitles(navHtml, opfDir)) {
        tocTitles.set(href, title);
      }
    }
  }

  const spineRefs = asArray(
    asNode(pkg.spine).itemref as XmlNode | XmlNode[] | undefined,
  ).map((raw) => asNode(raw));

  const chapters: ParsedEpubChapter[] = [];
  const seenHrefs = new Set<string>();
  let skippedEmpty = 0;
  let truncated = false;

  for (const ref of spineRefs) {
    const idref = textOf(ref['@_idref']);
    const item = manifest.get(idref);

    // Bỏ qua ảnh bìa, CSS, font… chỉ đọc tài liệu XHTML
    if (!item || !/x?html/i.test(item.mediaType)) continue;
    if (seenHrefs.has(item.href)) continue;
    seenHrefs.add(item.href);

    const html = await readZipText(zip, item.href);
    if (!html) continue;

    const bodyHtml = extractBody(html);
    const content = htmlToPlainText(bodyHtml).slice(0, options.maxChapterChars);
    const words = countWords(content);

    // Trang bìa / bản quyền thường chỉ vài chữ → coi như rỗng
    if (words < 5) {
      skippedEmpty += 1;
      continue;
    }

    if (chapters.length >= options.maxChapters) {
      truncated = true;
      break;
    }

    const tocTitle = tocTitles.get(item.href) ?? '';
    const headingTitle = readHeadingTitle(bodyHtml);

    const title = normalizeTitle(tocTitle || headingTitle, chapters.length + 1);

    chapters.push({
      href: item.href,
      title,
      content: dropLeadingHeading(content, title),
    });
  }

  if (chapters.length === 0) {
    throw new Error(
      'Không tìm thấy chương nào trong file EPUB (file có thể chỉ chứa ảnh hoặc nội dung không đọc được)',
    );
  }

  return {
    meta: {
      title: metadata.title,
      author: metadata.author,
      language: metadata.language,
      publisher: metadata.publisher,
      chapterCount: chapters.length,
      wordCount: chapters.reduce((total, chapter) => total + countWords(chapter.content), 0),
      parseMs: Date.now() - startedAt,
      skippedEmpty,
      truncated,
    },
    chapters,
  };
}
