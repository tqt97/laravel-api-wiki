# Performance và trải nghiệm đọc

## Ngân sách/ưu tiên

- Search phải local và phản hồi ngay trên corpus MVP; tránh request round-trip.
- HTML/CSS/JS nhỏ, không tải framework UI hoặc syntax highlighter lớn; syntax highlighting hiện là renderer nhẹ lúc build.
- Nội dung text ưu tiên; không render ảnh nặng trong article nếu không tăng khả năng hiểu.
- Ưu tiên LCP/INP/CLS tốt trên mobile mạng trung bình; lấy số đo trước khi đặt ngưỡng production.

## Hiện trạng

- Static Vite output phù hợp CDN; search Fuse index được tạo một lần qua `useMemo`.
- Metadata được load lúc module khởi động; Markdown HTML chỉ parse khi mở article.
- Search theo weighted title/summary/tags/category trên metadata; body không còn nằm trong initial bundle.
- Responsive sidebar biến thành drawer; có reduced-motion support.
- Font dùng system stack có fallback tiếng Việt, không có Google Fonts request.

## Scale-up triggers

Hiện trạng đã xử lý:
1. Sinh manifest metadata ở build time.
2. Tách body thành per-article chunk và lazy-load khi mở bài.

Khi corpus tiếp tục lớn:
1. Tách manifest/search index theo content type.
2. Debounce search chỉ khi profiling cho thấy cần.
3. Dùng Worker nếu fuzzy search gây long task trên thiết bị mục tiêu.
4. Đo bundle, Lighthouse/Web Vitals và search latency trước/sau.

## UX yêu cầu

- Search keyboard focusable, có shortcut và trạng thái rỗng hữu ích.
- Giữ thứ tự match có ý nghĩa; filter query/category/tag phải nhất quán.
- Độ rộng dòng đọc thoải mái, code block scroll ngang, headings có scroll margin.
- Table scroll ngang trong wrapper riêng, không làm vỡ chiều ngang document.
- Header không sticky; sidebar/TOC sticky để giữ navigation trong vùng đọc.
- Hỗ trợ 360px+, dark theme, keyboard, reduced motion.
- Không dùng animation để trì hoãn nội dung hoặc làm giảm khả năng đọc.
