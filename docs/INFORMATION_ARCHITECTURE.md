# Information architecture và taxonomy

## Đường phân loại

`Language → Framework/Runtime → Component → API entry`.

Category hiện ở dạng `Laravel / Collections`, `Laravel / Eloquent`, `PHP / Arrays`, `PHP / Language`. Khi mở rộng, không nhét version vào category; version là facet riêng.

## URL contract

- Bài viết dùng route sạch `/api/<article-id>`, trong đó `article-id` là ID ổn định trong frontmatter.
- Tag dùng `/tag/<tag>`; không dùng hash hoặc giữ tag cũ khi chuyển bài.
- Vercel fallback về `index.html`, còn post-build tạo entry HTML tĩnh cho từng route để crawler nhận được metadata SEO riêng.
- Legacy hash URL vẫn được đọc một lần để chuyển sang route sạch.

## Quy tắc taxonomy

- Một category chính cho mỗi entry; tag là chủ đề phụ.
- Tag mô tả behavior hoặc concern (`exception`, `query`, `null`, `performance`), không nhân bản tên category.
- Dùng kebab-case, tiếng Anh cho identifiers và thuật ngữ kỹ thuật phổ biến để tìm kiếm ổn định.
- Không tạo tag đồng nghĩa nếu có thể hợp nhất (`db`/`database` → chọn một canonical tag).
- Related links nên tạo cụm học tập: same name/different owner, alternatives, prerequisite, next step.

## Taxonomy đề xuất khi mở rộng

- Laravel: Collections, Eloquent, Query Builder, Request, Validation, Routing, Middleware, Auth, Cache, Queue, Filesystem, HTTP Client, Testing, Container, Events.
- PHP: Language, Arrays, Strings, Iterators, SPL, Date/Time, Error handling, Reflection, Composer ecosystem.
- Later: TypeScript/JavaScript hoặc framework khác chỉ khi giữ được source/version rules.

## Search facets tương lai

Owner/class, framework version, PHP version, level, execution boundary (memory/database/network), return/failure mode.
