# QA checklist

## Build và content
- [ ] `npm install` hoàn tất không lỗi.
- [ ] `npm run format:check`, `npm run lint` và `npm run build` thành công.
- [ ] `npm run catalog:sync` bóc tách đủ API articles từ 68 source files và cập nhật `docs/API_CATALOG_IMPORT_MATRIX.md`.
- [ ] `npm run content:manifest` đồng bộ `src/content/generated/manifest.ts` với `content/articles/`.
- [ ] Mỗi Markdown entry được import, metadata đầy đủ, IDs không trùng.
- [ ] Related IDs và heading anchors hợp lệ.
- [ ] Snippets/output, source/version và exception claims đã review.
- [ ] `postbuild` sinh đủ static pages cho article và tag.

## Search/navigation
- [ ] Tìm API exact name, keyword summary, tag và body.
- [ ] `Cmd/Ctrl+K` focus search; Escape xóa query.
- [ ] Category/tag/query kết hợp; clear filters hoạt động.
- [ ] Empty state có hướng tìm tiếp.
- [ ] Related cards và TOC điều hướng đúng.
- [ ] Vào `/api/<id>` và `/tag/<tag>` chọn đúng nội dung; reload và back/forward không giữ state cũ.

## UI/accessibility
- [ ] Desktop 1280px; tablet 768px; mobile 360px.
- [ ] Drawer mở/đóng; không che nội dung khi đóng.
- [ ] Keyboard focus rõ; button có accessible label.
- [ ] Dark/light mode giữ tương phản.
- [ ] Reduced motion không bị ép animation.
- [ ] Bảng và code block không làm vỡ chiều ngang trang.
- [ ] Code copy đổi trạng thái thành công; language label và syntax màu đúng.
- [ ] Header không sticky; sidebar/TOC giữ đúng điểm đọc.

## Publish
- [ ] Vercel build output `dist` đúng.
- [ ] Reload clean URL `/api/*` và `/tag/*` không trả 404.
- [ ] Title/description/canonical/OG/Twitter/JSON-LD chính xác ở HTML static.
- [ ] OG image, favicon và `robots.txt` được phục vụ.
- [ ] Không có secret/env key trong artifact.
