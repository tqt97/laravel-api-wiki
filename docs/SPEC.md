# Product specification

## Phạm vi chức năng

| ID | Yêu cầu | MVP |
|---|---|---|
| FR-01 | Hiển thị danh sách mục tra cứu theo category | Có |
| FR-02 | Search title, summary, tags, category, content | Có |
| FR-03 | Filter theo category và tag | Có |
| FR-04 | Xem nội dung Markdown đã render | Có |
| FR-05 | TOC theo heading cấp 2 | Có |
| FR-06 | Mở bài liên quan | Có |
| FR-07 | Dark mode lưu preference local | Có |
| FR-08 | Shortcut Cmd/Ctrl+K và Escape | Có |
| FR-09 | Version-aware filtering, SEO per article/tag, clean URL | Một phần |
| FR-10 | RSS/Atom feed | Chưa |

## Phi chức năng

- Static hosting, không yêu cầu server runtime hoặc database.
- Tìm kiếm phải phản hồi tức thời với corpus MVP; index không gửi dữ liệu người đọc ra ngoài.
- Layout dùng được từ màn hình nhỏ 360px trở lên.
- Điều khiển chính dùng được bằng keyboard; tôn trọng reduced motion.
- Nội dung phải khai báo `version`, `source`, `category`, tags và ID ổn định.
- Không đưa code ví dụ có credential hoặc dữ liệu production.
- Article dùng `/api/<article-id>` và tag dùng `/tag/<tag>`; route phải reload được trên Vercel.
- Build phải sinh metadata SEO riêng cho article/tag: title, description, canonical, OG/Twitter và JSON-LD.
- Bảng có scroll ngang riêng trên viewport hẹp; code block có language label và copy feedback.

## Search behavior

Fuse.js tìm gần đúng với trọng số cao nhất cho title, tiếp đến summary, tags, category và body. Category/tag là filter kết hợp AND với query. Search query không phân biệt chữ hoa thường. Kết quả hiện tại xếp theo độ phù hợp của query; không query thì theo thứ tự registry.

## Content metadata

`id`, `title`, `summary`, `category`, `language`, `source`, `version`, `level`, `tags`, `related`, `updated` là metadata của mỗi article. `related` chứa ID, không dùng title làm khóa. Ngôn ngữ content hiện tại là tiếng Việt; code/API giữ nguyên ngôn ngữ gốc.

## URL và SEO behavior

- Vào `/api/<id>` sẽ chọn đúng article theo ID.
- Vào `/tag/<tag>` sẽ lọc tag và chọn article đầu tiên thuộc tag để không hiển thị content lệch ngữ cảnh.
- Điều hướng trong app dùng `history.pushState`; `popstate` khôi phục article/tag/filter state.
- Post-build tạo static entry page cho từng article/tag để crawler không phụ thuộc việc execute React.
