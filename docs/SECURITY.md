# Security notes

- Đây là static site; không có secrets hoặc server-side privileged key.
- Markdown là nội dung trong repository, chỉ được publish sau review. Renderer dùng HTML insertion và hiện sanitize bằng DOMPurify trước khi render; nếu mở ingest nội dung không tin cậy, phải review lại allowlist và link policy.
- Không đưa ví dụ chứa token thật, thông tin cá nhân, production host hoặc payload có thể gây hại.
- Dependabot/npm audit và cập nhật dependencies cần thực hiện trong quy trình maintainer trước khi phát hành rộng.
- Search hiện chỉ chạy local và không gửi query tới dịch vụ bên ngoài.
- Copy code chỉ ghi nội dung code hiện đang hiển thị vào clipboard người dùng; không upload dữ liệu.
- SEO static generator chỉ đọc frontmatter trong repository, không đọc secrets hoặc runtime credentials.
