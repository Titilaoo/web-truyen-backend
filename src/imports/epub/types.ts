// Kết quả đọc một file EPUB (chạy trong worker thread, không chặn event loop)
export interface ParsedEpubChapter {
  // Tiêu đề chương đã đọc từ mục lục / thẻ h1-h2 / fallback "Chương N"
  title: string;
  // Nội dung văn bản thuần, đoạn cách nhau bằng một dòng trống
  content: string;
  // Đường dẫn file xhtml trong EPUB, dùng để đối chiếu mục lục
  href: string;
}

export interface ParsedEpubMeta {
  title: string;
  author: string;
  language: string;
  publisher: string;
  // Số chương đọc được sau khi bỏ trang rỗng (bìa, bản quyền…)
  chapterCount: number;
  wordCount: number;
  parseMs: number;
  // Số file trong spine bị bỏ vì không có nội dung
  skippedEmpty: number;
  // true khi file vượt quá số chương tối đa và bị cắt bớt
  truncated: boolean;
}

export interface ParsedEpub {
  meta: ParsedEpubMeta;
  chapters: ParsedEpubChapter[];
}
