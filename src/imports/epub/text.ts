import sanitizeHtml from 'sanitize-html';

// Nội dung chương chỉ nằm trong file TXT trên cloud → helper dùng chung
// với ChaptersService, đặt ở common/utils
import { buildChapterTxt, countWords } from '../../common/utils/chapter-text';

export { buildChapterTxt, countWords };

// Thẻ kết thúc khối → xuống dòng, để đoạn văn không bị dính vào nhau khi bóc HTML
const BLOCK_CLOSE_TAGS =
  /<\/\s*(p|div|li|tr|h[1-6]|section|article|blockquote|pre|figcaption|dd|dt)\s*>/gi;

// Thẻ bị bỏ cả nội dung (không phải văn bản truyện)
const NON_TEXT_TAGS = ['script', 'style', 'head', 'title', 'svg', 'math', 'noscript'];

const HTML_HINT = /<(p|div|br|h[1-6]|span|em|strong|i|b)\b[^>]*>/i;

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  hellip: '…',
  mdash: '—',
  ndash: '–',
  laquo: '«',
  raquo: '»',
  ldquo: '“',
  rdquo: '”',
};

/** sanitize-html trả HTML nên ký tự đặc biệt bị escape — giải mã lại cho văn bản thuần. */
function decodeEntities(text: string): string {
  return text.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (match, entity: string) => {
    if (entity.startsWith('#')) {
      const code =
        entity[1].toLowerCase() === 'x'
          ? Number.parseInt(entity.slice(2), 16)
          : Number.parseInt(entity.slice(1), 10);

      return Number.isFinite(code) && code > 0 ? String.fromCodePoint(code) : match;
    }

    return NAMED_ENTITIES[entity.toLowerCase()] ?? match;
  });
}

/** Gom khoảng trắng thừa, giữ tối đa 1 dòng trống giữa các đoạn. */
export function normalizePlainText(raw: string): string {
  return raw
    .replace(/\r\n?/g, '\n')
    .replace(/\u00a0/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * XHTML của EPUB → văn bản thuần. Thẻ khối được chuyển thành dòng trống để
 * trình đọc (chia đoạn theo "\n\n") hiển thị đúng, sanitize-html lo phần
 * giải mã thực thể và bỏ script/style.
 */
export function htmlToPlainText(html: string): string {
  const withoutBlocks = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<\s*br\s*\/?\s*>/gi, '\n')
    .replace(BLOCK_CLOSE_TAGS, '\n\n');

  const text = sanitizeHtml(withoutBlocks, {
    allowedTags: [],
    allowedAttributes: {},
    nonTextTags: NON_TEXT_TAGS,
  });

  return normalizePlainText(decodeEntities(text));
}

/**
 * Nội dung admin dán tay: nếu dán từ web (có thẻ HTML) thì bóc thẻ,
 * còn văn bản thuần thì chỉ chuẩn hoá khoảng trắng để không mất chữ.
 */
export function normalizeChapterContent(raw: string): string {
  return HTML_HINT.test(raw) ? htmlToPlainText(raw) : normalizePlainText(raw);
}

/** Bóc thẻ HTML khỏi một đoạn ngắn (tiêu đề chương, nhãn mục lục). */
export function stripTags(raw: string): string {
  return normalizePlainText(
    decodeEntities(
      sanitizeHtml(raw, {
        allowedTags: [],
        allowedAttributes: {},
        nonTextTags: NON_TEXT_TAGS,
      }),
    ),
  );
}

/** Tên file TXT gợi ý khi admin tải về (dùng cho response). */
export function slugifyFileName(value: string, fallback: string): string {
  const slug = value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);

  return slug || fallback;
}
