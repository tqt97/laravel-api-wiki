# Changelog

Các thay đổi đáng chú ý của dự án được ghi tại đây. Định dạng dựa trên Keep a Changelog; phiên bản dựa trên Semantic Versioning.

## [Unreleased]

### Changed

- Rà soát header/sidebar responsive: search dùng chung ở header, navigation phân cấp Laravel/PHP → category → bài viết, và mobile drawer có overlay/scroll lock.
- Làm rõ contract search hiện tại chỉ lập chỉ mục metadata; article body vẫn lazy-load theo bài.
- Tăng validation metadata, xử lý lỗi lazy-load article và bổ sung OG/Twitter image cho static SEO pages.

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
- Bóc tách 68 source files từ `api-catalog/` thành 1.029 API articles theo từng API focus, chuẩn hóa template/frontmatter/related và tạo [import matrix](docs/API_CATALOG_IMPORT_MATRIX.md); giữ rõ ranh giới static evidence với runtime proof.
- Thêm 68 bài tổng hợp chuyên sâu vào tab `Bài viết`, giữ riêng lớp context với tab tra cứu API đơn.
