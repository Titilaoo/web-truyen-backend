/**
 * Nội dung chương truyện chữ chỉ được lưu dưới dạng file TXT trên cloud,
 * database chỉ giữ URL (chapters.content_txt_url). Vì vậy file TXT phải tự
 * đủ nghĩa khi admin tải về, còn khi trả cho trình đọc thì bỏ phần tiêu đề đi.
 */

export function countWords(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

/** Nội dung file TXT của một chương (bản lưu trên cloud). */
export function buildChapterTxt(title: string, content: string): string {
  const heading = title.trim()
    ? `${title.trim()}\n${'='.repeat(Math.min(60, Math.max(8, title.trim().length)))}\n\n`
    : '';

  return `${heading}${content.trim()}\n`;
}

function comparable(value: string) {
  return value.toLowerCase().replace(/\s+/g, ' ').trim();
}

/**
 * Bỏ tiêu đề mà buildChapterTxt đã thêm vào file TXT để trình đọc không hiện
 * lặp lại tiêu đề chương (tiêu đề thật lấy từ database).
 */
export function stripChapterTxtHeading(
  text: string,
  title?: string | null,
): string {
  const normalized = text.replace(/\r\n?/g, '\n').trim();
  const lines = normalized.split('\n');

  // Tiêu đề luôn đi kèm dòng gạch "====" ngay dưới
  if (lines.length < 3 || !/^=+$/.test(lines[1].trim())) {
    return normalized;
  }

  const first = comparable(lines[0]);
  const expected = comparable(title ?? '');
  const isChapterLabel = /^ch(ương|uong)\s*\d+/i.test(lines[0]);

  if (expected && !first.includes(expected) && !isChapterLabel) {
    return normalized;
  }

  let index = 2;
  while (index < lines.length && !lines[index].trim()) {
    index += 1;
  }

  return lines.slice(index).join('\n').trim();
}
