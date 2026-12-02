---
id: catalog-02-http-security-validation-and-requests-attributes
title: attributes()
summary: "Tra cứu attributes(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/validation-and-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, attributes]
related: [catalog-02-http-security-validation-and-requests-request, catalog-02-http-security-validation-and-requests-validator-make-data-rules, catalog-02-http-security-validation-and-requests-passes]
updated: 2026-12-02
---
# attributes()

## Bản chất

`attributes()` là API được tách riêng từ bài **Validation, Form Request và dữ liệu đầu vào**. Context nguồn: **`after` hook và lỗi liên trường / Validation nhiều file và nested arrays**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function attributes(): array
{
    return [
        'profile.name' => 'tên hồ sơ',
        'attachments.*' => 'tệp đính kèm',
    ];
}
// Output: "The tên hồ sơ field is required."; payload vẫn dùng key profile.name.
```

**Bản chất.** `attributes()` chỉ đổi tên field trong message; key dữ liệu, rule và payload trả về không thay đổi.

**Khi dùng.** Dùng đổi tên field trong validation message; không thay đổi key dữ liệu hoặc policy.

> [!NOTE]
> Với wildcard như `attachments.*`, kiểm tra message của từng index và giữ error key ổn định cho client. Nếu cần đổi nội dung lỗi theo locale, dùng `messages()`/lang files; đừng nhét dữ liệu người dùng vào label.

- Đặt allowlist key cho array object (`items` rule với key được phép) để chặn nested input dư thừa.
- File: validate MIME/content, kích thước và dimensions theo use case; không tin extension/tên file từ client.
- Password: dùng rule chuyên biệt và password hashing framework; không log dữ liệu đã nhập.
- Date/enum/boolean: parse có chủ đích; không dựa vào cast truthiness của PHP.
- Error messages: `attributes()` để đặt nhãn dễ đọc; giữ error key ổn định cho API/client.

Fluent file rule đọc MIME từ nội dung file để đoán loại, nhưng extension phía client là một tín hiệu riêng; với file ảnh, Laravel mặc định không nhận SVG:

```php
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\File;

'attachment' => ['required', File::types(['pdf'])->max('10mb')],
'avatar' => [
    'required',
    File::image()->max('5mb')->dimensions(Rule::dimensions()->maxWidth(2400)->maxHeight(2400)),
],
// Output: attachment/avatar bị reject theo MIME/size/dimensions trước khi được promote khỏi quarantine.
```

Chỉ bật `allowSvg` khi có nhu cầu và pipeline sanitize/serve SVG an toàn. Lưu file với key do server sinh (ví dụ `hashName()`), ngoài web root hoặc trên private disk; MIME validation không chặn payload thực thi nếu tên file nguy hiểm được phục vụ như PHP.

Với file được chia sẻ hoặc xử lý tự động, cân nhắc upload vào vùng quarantine private, ghi metadata trạng thái `pending_scan`, scan bằng worker, rồi mới promote sang vị trí có thể download/parse. Kiểm tra quyền ở cả upload và finalize; đừng để client tự chọn storage path hay tự đánh dấu file “đã scan”.

## Khi dùng

Dùng đổi tên field trong validation message; không thay đổi key dữ liệu hoặc policy.

## Khi không dùng

Nếu cần đổi nội dung lỗi theo locale, dùng `messages()`/lang files; đừng nhét dữ liệu người dùng vào label. Kiểm tra quyền ở cả upload và finalize; đừng để client tự chọn storage path hay tự đánh dấu file “đã scan”.

## API liên quan

- [Request](./catalog-02-http-security-validation-and-requests-request)
- [Validator::make($data, $rules)](./catalog-02-http-security-validation-and-requests-validator-make-data-rules)
- [passes()](./catalog-02-http-security-validation-and-requests-passes)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/validation-and-requests.md`.
- Bài nguồn: **Validation, Form Request và dữ liệu đầu vào**; context: **`after` hook và lỗi liên trường / Validation nhiều file và nested arrays**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
