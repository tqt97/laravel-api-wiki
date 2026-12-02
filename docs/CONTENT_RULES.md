# Quy chuẩn nội dung API — bắt buộc

## 1. Mục tiêu và thứ tự ưu tiên

Mỗi bài giúp người đọc chọn đúng API trong tình huống thực tế. Ưu tiên theo thứ tự: correctness → phân biệt semantics → dùng được → dễ đọc → độ ngắn. Không đạt accuracy thì không publish dù bài đã đủ heading.

## 2. Định danh API

Phải ghi rõ:
- Tên đầy đủ và owner: function, class, namespace, trait/facade/builder.
- Package/component cung cấp; phân biệt PHP core, Laravel core, Symfony component và package bên thứ ba.
- Signature/argument quan trọng, return type/shape và exception/failure.
- Phiên bản đã kiểm chứng; nếu khác giữa major versions, tách behavior hoặc ghi matrix.
- Official documentation và source link/version/tag hoặc source path.

Không chỉ viết “Laravel có method X” nếu nhiều object có method trùng tên.

## 3. Quy tắc kiểm chứng

Trước khi viết hoặc sửa semantics:
1. Tra tài liệu chính thức cho version mục tiêu.
2. Nếu docs chưa rõ, kiểm tra implementation/source test của đúng tag.
3. Với claim về query, transaction, exception conversion hoặc performance, kiểm tra đúng boundary và ghi điều kiện.
4. Chạy snippet nếu có môi trường phù hợp; nếu chưa chạy, ghi rõ là minh họa/chưa chạy.
5. Ghi `updated` khi behavior hoặc source được re-verified.

Không tuyên bố benchmark, “O(1)”, query count hoặc HTTP status nếu không có cơ sở cụ thể.

## 4. Ví dụ code

- Mỗi snippet phải minh họa đúng một ý chính, có tên biến rõ.
- Nêu import/context cần thiết hoặc đánh dấu giả định.
- Hiển thị output, return, SQL/side effect hoặc exception khi có ích.
- Dùng strict comparisons khi tránh coercion là chủ đề liên quan.
- Không đưa credential, private endpoint, dữ liệu người thật hoặc code dễ bị copy gây lỗ hổng.
- Nếu code là pseudocode, ghi rõ `Pseudocode`.
- Nếu behavior khác theo version, snippet phải gắn version.

## 5. Phân biệt semantics

Khi có API gần tên/khác owner, so sánh theo bảng hoặc tiêu chí cụ thể: nơi thực thi, input scope, return khi thiếu, exception, query/network/IO, ordering, lazy/eager, side effect và HTTP behavior. Không suy ra cùng semantics chỉ vì tên giống nhau.

## 6. Template nội dung

Các mục `Bản chất`, `Khi dùng`, `Khi không dùng`, `Lưu ý`, `API liên quan`, `Nguồn` là bắt buộc. Thêm headings cho signature/return, performance, security, version matrix, testing hoặc alternatives khi relevant; không lặp nội dung cho đủ mẫu.

## 7. Ngôn ngữ và biên tập

- Tiếng Việt tự nhiên, chính xác, ưu tiên câu chủ động.
- Giữ nguyên identifier, class names, error names và API terms.
- Định nghĩa thuật ngữ khi xuất hiện lần đầu hoặc link glossary.
- Tránh lời quảng cáo, khẳng định tuyệt đối, filler và paraphrase docs.
- Một bài một mục tiêu tra cứu; gộp chỉ khi APIs phải hiểu chung mới chọn đúng.
- Với bài nhập từ `api-catalog/`, importer phải tách mỗi API token ở heading `####` thành một bài riêng. Chỉ giữ nhóm trong một bài khi không thể hiểu đúng interface nếu tách khỏi context; matrix phải ghi rõ source section, API focus và evidence limit.

## 8. Metadata

Bắt buộc: `id`, `title`, `summary`, `category`, `language`, `source`, `version`, `level`, `tags`, `related`, `updated`. ID dùng lowercase kebab-case ổn định; tags lowercase kebab-case, nhất quán; `related` phải tồn tại. Registry validation chạy khi build để bắt metadata thiếu, duplicate IDs và related IDs sai. `updated` dùng ISO `YYYY-MM-DD`.

## 9. Acceptance checklist

- [ ] Đúng owner/class/package và version.
- [ ] Signature, return, missing/failure semantics rõ.
- [ ] Claim có nguồn tin cậy.
- [ ] Có ví dụ/output hoặc giải thích tại sao không cần ví dụ.
- [ ] Có khi dùng và khi tránh.
- [ ] Đã phân biệt API gần giống.
- [ ] Side effects/performance/security được đề cập khi liên quan.
- [ ] Metadata, tags, related IDs hợp lệ.
- [ ] Không có link hỏng, output bịa hoặc claim không kiểm chứng.
