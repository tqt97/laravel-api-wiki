# Wiki API Index

Wiki tiếng Việt để tra cứu PHP và Laravel theo ngữ cảnh. Mỗi bài tập trung vào owner/API surface, semantics, nơi thực thi, failure mode, ví dụ và lựa chọn gần giống.

## Hiện trạng

- React + Vite + TypeScript, deploy static trên Vercel.
- Markdown là source of truth tại `content/articles/`.
- `api-catalog/` là nguồn của 68 bài chủ đề Laravel; `npm run catalog:sync` bóc tách hiện tại thành 1.029 API articles và tái tạo matrix.
- Header có hai tab độc lập: **API** cho tra cứu method/class cụ thể và **Bài viết** cho 68 bài tổng hợp chuyên sâu theo chủ đề.
- Local fuzzy search bằng Fuse.js; không gửi query ra ngoài.
- Filter theo category/tag, clean URL, TOC active theo scroll, reading progress và back-to-top.
- Code block có syntax highlighting, language label và copy feedback.
- Dark mode, responsive từ 360px, keyboard shortcut `Cmd/Ctrl+K`, reduced-motion support.
- SEO per article/tag: canonical, Open Graph, Twitter Card, JSON-LD và static HTML pages sau build.

## Bắt đầu nhanh

Yêu cầu Node.js 20+ và npm.

```bash
npm install
npm run dev
```

Mở URL Vite in ra, thường là `http://localhost:5173`.

## Scripts

```bash
npm run dev          # Vite development server
npm run format       # Format code bằng Prettier
npm run format:check # Kiểm tra format, không sửa file
npm run catalog:sync # Bóc tách API articles từ 68 source files
npm run content:manifest # Tạo lại metadata manifest từ Markdown
npm run lint         # TypeScript check
npm run build        # Vite build + generate static SEO pages
npm run preview      # Preview dist output
```

CI chạy `npm ci`, `format:check`, `lint` và `build` trên Node.js 20.

## Navigation và URL

- `/` là trang index giới thiệu và định hướng; không tự mở một bài viết mặc định.
- Article: `/api/<article-id>`, ví dụ `/api/collection-first`.
- Tag: `/tag/<tag>`, ví dụ `/tag/php`.
- Hash URL cũ vẫn được đọc để chuyển sang clean URL.
- Chuyển article/tag dùng `history.pushState`; back/forward đồng bộ lại UI.
- Vercel fallback về `index.html`; post-build tạo entry HTML tĩnh cho từng article/tag.

## Tìm kiếm và đọc

- Nhấn `Cmd+K` trên macOS hoặc `Ctrl+K` trên Windows/Linux để focus search.
- Tìm theo title, summary, tags và category trong metadata manifest; nội dung Markdown chỉ được lazy-load khi mở bài để giữ initial bundle nhẹ.
- Category/tag/query kết hợp theo AND.
- `Esc` xóa query và rời focus.
- TOC tự active theo heading đang nằm trong vùng đọc.
- Bảng có scroll ngang riêng trên màn hình hẹp; code block không làm tràn trang.

## Thêm hoặc sửa bài viết

1. Sao chép `docs/ARTICLE_TEMPLATE.md` thành file slug trong `content/articles/`.
2. Điền đủ frontmatter theo `docs/CONTENT_RULES.md`.
3. Dùng ID lowercase kebab-case ổn định; `related` phải trỏ tới ID tồn tại.
4. Thêm official docs/source link và ghi rõ version/điều kiện kiểm chứng.
5. Chạy `npm run content:manifest` để cập nhật registry sinh tự động.
6. Cập nhật `CHANGELOG.md` nếu thay đổi ảnh hưởng người đọc.
7. Chạy `npm run format`, `npm run lint` và `npm run build`.

Registry dùng generated metadata manifest để search/sidebar chỉ tải dữ liệu nhẹ; Markdown body và HTML được lazy-load theo article qua `import.meta.glob`. Mỗi API token trong heading `####` được tách thành một article riêng; source context vẫn được giữ trong bài và matrix.

## Deploy Vercel

Vercel dùng cấu hình trong `vercel.json`:

- Framework: Vite.
- Build command: `npm run build`.
- Output directory: `dist`.
- Node.js: 20.
- Rewrite SPA fallback và cache header cho ảnh OG.

Đặt `SITE_URL` trong Vercel nếu muốn canonical/JSON-LD dùng domain production cố định. Nếu không có, build dùng `VERCEL_PROJECT_PRODUCTION_URL` hoặc `VERCEL_URL` khi Vercel cung cấp.

## Cấu trúc

```text
content/articles/api/         # API reference pages
content/articles/guides/      # Bài viết tổng hợp theo chủ đề
content/articles/*.md         # Bài viết thủ công ổn định
public/                       # favicon, OG image, robots.txt
scripts/generate-seo-pages.mjs # Static article/tag HTML sau Vite build
scripts/generate-content-manifest.mjs # Metadata manifest cho search/sidebar
src/
  app/App.tsx                 # State orchestration
  app/routes.ts               # Clean URL contract
  app/seo.ts                  # Runtime metadata
  components/                 # Header, sidebar, reader, TOC, Markdown
  content/index.ts            # Metadata registry, lazy loader, renderer, validator
  content/generated/manifest.ts # Generated metadata registry
  main.tsx                    # React entry point
  style.css                   # Design tokens, layout, responsive, theme
docs/                         # Product, content, architecture, QA, release
```

## Tài liệu dự án

- [Kế hoạch](docs/PLAN.md)
- [Đặc tả](docs/SPEC.md)
- [Kiến trúc](docs/ARCHITECTURE.md)
- [Quy chuẩn nội dung](docs/CONTENT_RULES.md)
- [Template bài viết](docs/ARTICLE_TEMPLATE.md)
- [Information architecture](docs/INFORMATION_ARCHITECTURE.md)
- [Performance](docs/PERFORMANCE.md)
- [QA checklist](docs/QA.md)
- [Release](docs/RELEASE.md)
- [Security](docs/SECURITY.md)
- [Đóng góp](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)
- [Catalog import matrix](docs/API_CATALOG_IMPORT_MATRIX.md)

## Giới hạn hiện tại

Đây vẫn là static reference wiki: chưa có CMS, authentication, analytics, RSS, database hoặc server-side search. Parser frontmatter chỉ hỗ trợ scalar và inline list. Metadata của 1.103 bài nằm trong manifest; body được tách thành chunk theo bài. Initial bundle hiện khoảng 1.47 MB raw, còn article body tải khi người dùng mở.
