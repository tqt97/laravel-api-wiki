# Product plan

## Mục tiêu

Giảm thời gian tra cứu API và giảm việc chọn nhầm method bằng cách trình bày semantics, ngữ cảnh dùng, failure mode và lựa chọn gần nhau trong một trang đọc nhanh.

## Người dùng chính

- PHP/Laravel developers cần nhớ API hoặc kiểm tra cách dùng.
- Người học cần phân biệt các method trùng tên giữa Collection, Eloquent và PHP.
- Người viết bài kỹ thuật cần có nguồn và version để kiểm chứng.

## Nguyên tắc sản phẩm

1. Tìm thấy nhanh: search local, keyboard shortcut, taxonomy hữu ích.
2. Đọc hiểu nhanh: summary, ví dụ và distinction xuất hiện sớm.
3. Đúng trước rộng: bài ít nhưng sâu, nguồn/version rõ.
4. Tải nhanh: static output, không backend trong MVP, dependency tối thiểu.
5. Mở rộng được: metadata ổn định, content template, taxonomy đa ngôn ngữ/framework.

## MVP đã khởi tạo

- [x] Static wiki với Markdown.
- [x] Search theo title, summary, tags, category và body.
- [x] Filter category/tag, keyboard shortcut.
- [x] Article view, TOC, related links, responsive và dark mode.
- [x] Sáu bài mẫu PHP/Laravel.
- [x] Bóc tách 68 source files từ `api-catalog/` thành 1.029 API articles và có import matrix.
- [x] Bổ sung 68 bài tổng hợp vào tab `Bài viết`, tách biệt với tab `API`.
- [x] Tách content thành `content/articles/api/` và `content/articles/guides/`; generate metadata manifest và lazy-load body.
- [x] Clean article/tag URLs, static SEO pages, OG image và Vercel configuration.
- [x] Prettier và GitHub Actions quality CI.

## Tiếp theo

### 0.2 — Content quality
- [x] Validator kiểm tra metadata, duplicate ID và related target.
- [x] Thêm official source URLs cho 6 bài mẫu.
- Tạo kiểm tra dead anchors và validate external source links.
- Thêm thêm các cụm Request/Validation/Cache/Queues/Database theo template.

### 0.3 — Search and navigation
- [x] Xây generated manifest và lazy-load article bodies.
- Tách manifest/search index theo content type nếu metadata vượt ngưỡng initial bundle hiện tại.
- Highlight query trong kết quả; recent searches; `/` shortcut.
- Filter theo owner/class, version và difficulty.

### 0.4 — Publishing
- RSS/Atom và sitemap chính thức theo production domain.
- Version selector và compatibility matrix.
- Contribution PR automation và preview deployment.

## Ngoài MVP

CMS, user accounts, comments, server-side search, analytics cá nhân, multi-language authoring UI. Chỉ thêm khi có nhu cầu thật và ADR nêu chi phí vận hành.

## Điều kiện hoàn thành MVP

Người đọc có thể tìm bài theo tên/từ khóa, chọn category/tag, đọc article trên mobile/desktop, theo TOC và mở bài liên quan. Maintainer có thể thêm bài theo template và tái tạo site bằng npm scripts.
