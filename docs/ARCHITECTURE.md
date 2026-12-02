# Kiến trúc

## Quyết định MVP

- **Vite + React + TypeScript:** UI nhỏ, static bundle, developer workflow đơn giản.
- **Markdown trong repo:** version control, review diff, portable, không cần CMS/server.
- **Import `?raw` tường minh:** Vite đưa nội dung từ `content/articles/` vào bundle; registry hiện nhỏ, triển khai dễ hiểu và deterministic.
- **Fuse.js ở client:** search gần đúng không tạo network request sau initial load.
- **Static Vercel deployment:** CDN phục vụ HTML/JS/CSS và các SEO entry pages, không database/API.

## Data flow

```text
Markdown + frontmatter
       ↓ explicit imports từ root content/
Article registry/parser
       ↓ in-memory metadata + rendered HTML
App orchestration + Fuse index
       ↓
Components / search / filters / navigation
```

## Ranh giới hiện tại

- Content: `content/articles/`.
- Parser/registry: `src/content/index.ts`.
- App orchestration: `src/app/App.tsx`.
- Route contract and SEO: `src/app/routes.ts`, `src/app/seo.ts`.
- UI components: `src/components/`.
- Theme/layout: `src/style.css`.
- Static SEO generator: `scripts/generate-seo-pages.mjs`.
- Deployment: `vercel.json`, `public/robots.txt`, `public/api-index-og.svg`.

## Rủi ro kỹ thuật và cách xử lý kế tiếp

- **Bundle phình theo nội dung:** hiện toàn bộ body được import; khi hàng trăm bài, sinh lightweight index lúc build và lazy-load body.
- **Markdown HTML injection:** HTML từ Markdown được sanitize bằng DOMPurify trước khi render; vẫn chỉ nhận content đã review và giữ dependencies cập nhật.
- **Frontmatter parser tối giản:** hiện chỉ hỗ trợ scalar và list inline, không phải YAML tổng quát. Không dùng syntax phức tạp khi chưa thay parser.
- **SEO article-level:** post-build tạo HTML entry riêng cho từng bài/tag; runtime vẫn cập nhật metadata khi điều hướng trong app.
- **Typography:** dùng system font stack có fallback tiếng Việt; không có request Google Fonts trong runtime.
- **URL/SEO consistency:** runtime route metadata và post-build HTML generator phải cùng dùng `/api/<id>` và `/tag/<tag>`; thay đổi route cần cập nhật cả hai.

## ADR cần có khi thay đổi

Đổi content format, thêm backend/CMS/search service, đổi routing/prerendering, hoặc thêm analytics cần ADR ghi context, lựa chọn, trade-offs và migration.
