# Changelog

Các thay đổi đáng chú ý của dự án được ghi tại đây. Định dạng dựa trên Keep a Changelog; phiên bản dựa trên Semantic Versioning.

## [0.1.0] - 2026-12-02

### Added

- Khởi tạo wiki tra cứu Laravel/PHP bằng React, Vite và TypeScript.
- Tìm kiếm fuzzy local, lọc danh mục và tags, phím tắt `Cmd/Ctrl+K`.
- Giao diện đọc responsive, dark mode, TOC và bài liên quan.
- Sáu bài mẫu: Collection `first`/`firstOrFail`, Eloquent `firstOrFail`/`findOrFail`, PHP `array_filter()` và `??`.
- Bộ tài liệu product spec, architecture, content rules, template, performance, QA và contributing.

### Changed

- Code block theo theme Dracula, có language label, copy button và trạng thái copied.
- URL bài viết dùng `/api/<article-id>` và tag dùng `/tag/<tag>`; bỏ hash URL cũ.
- Build sinh static SEO entry pages cho từng article/tag, gồm canonical, Open Graph, Twitter Card và JSON-LD.
- Thêm Prettier, GitHub Actions quality check và cache header cho ảnh OG trên Vercel.
- Rà soát và nâng cấp toàn bộ 6 bài API: signature, return/failure semantics, execution boundary, edge cases, comparison tables và official sources.
