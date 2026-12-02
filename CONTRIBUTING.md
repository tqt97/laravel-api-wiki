# Hướng dẫn đóng góp

Cảm ơn bạn đã giúp wiki chính xác và hữu ích hơn. Mọi thay đổi nội dung phải tuân theo `docs/CONTENT_RULES.md`; thay đổi UI cần giữ tiêu chí `docs/PERFORMANCE.md` và accessibility.

## Quy trình

1. Tạo branch theo dạng `docs/<topic>`, `feat/<topic>` hoặc `fix/<topic>`.
2. Với nội dung API, xác minh method, class, signature, return/exception semantics và phiên bản trong tài liệu chính thức hoặc source code.
3. Tạo/sửa Markdown từ `docs/ARTICLE_TEMPLATE.md`; dùng ID ổn định, slug ASCII, không tái sử dụng ID đã xóa.
4. Đặt bài trong `content/articles/` và cập nhật registry trong `src/content/index.ts`; kiểm tra category, tags và related links.
5. Cập nhật `CHANGELOG.md` nếu người đọc nhìn thấy thay đổi.
6. Chạy `npm run format`, `npm run format:check`, `npm run lint` và `npm run build`.
7. Mở preview, kiểm tra clean URL, desktop/mobile, tìm kiếm, tag filter, TOC, links, table overflow và dark mode.
8. Gửi PR với mô tả: mục tiêu, nguồn xác minh, phiên bản áp dụng, ảnh UI nếu đổi giao diện, kết quả lệnh kiểm tra.

## Tiêu chuẩn nội dung

- Viết tiếng Việt rõ, giữ nguyên tên API và thuật ngữ chuẩn.
- Mỗi bài tập trung một API hoặc một nhóm có quan hệ chặt.
- Không chép dài tài liệu upstream; diễn giải và thêm ngữ cảnh lựa chọn.
- Code ví dụ phải có đủ context để hiểu; phân biệt code chạy được và pseudocode.
- Không dùng output giả như kết quả thực tế; đánh dấu minh họa nếu phụ thuộc môi trường.

## Commit

Dùng Conventional Commits, ví dụ `docs(collection): clarify firstOrFail semantics`, `feat(search): add keyboard shortcut`, `fix(content): correct related article id`.

## Pull request checklist

- [ ] Đã xác minh nguồn và phiên bản.
- [ ] Đã phân biệt owner/class nếu tên API trùng.
- [ ] Đã mô tả return, failure và side effects.
- [ ] Có use / avoid / comparison / pitfalls.
- [ ] Metadata và related IDs hợp lệ.
- [ ] URL article/tag và SEO metadata không bị stale.
- [ ] Changelog/docs được cập nhật phù hợp.
- [ ] Format/lint/build thành công.
- [ ] Responsive, keyboard và dark mode không bị lỗi (nếu có UI change).
