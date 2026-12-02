# Quy trình phát hành

1. Chọn version theo SemVer: patch cho sửa lỗi, minor cho feature tương thích, major cho breaking change.
2. Cập nhật `CHANGELOG.md`, `package.json` version và docs nếu thay đổi behavior.
3. Chạy `npm run format:check`, `npm run lint`, `npm run build`, review content links và preview Vercel.
4. Kiểm tra smoke flows theo `docs/QA.md` trên mobile/desktop.
5. Tạo tag `vX.Y.Z`; ghi highlights, known limitations và link changelog.
6. Sau deploy, kiểm tra production URL, clean article/tag routes, static SEO metadata, tìm kiếm, article links và console/network errors.

GitHub Actions đã chạy `npm ci`, format check, TypeScript check và build trên Node.js 20. Preview deployment vẫn cần kiểm tra trong Vercel project thực tế.
