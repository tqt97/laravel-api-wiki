---
id: catalog-02-http-security-authorization-and-routing-all
title: all()
summary: "Tra cứu all(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, all]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# all()

## Bản chất

`all()` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Route metadata trên Laravel 13 / Signed URLs**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$raw = $request->all();
// Output: raw merged input được trả về; mọi key client gửi đều có thể xuất hiện và chưa qua allowlist.
```

**Bản chất.** `all()` trả toàn bộ input đã merge, có thể gồm field không dự kiến, nested payload và key do client thêm. Nó không chạy validation, authorization hay mass-assignment filtering.

**Khi dùng.** Chỉ dùng để debug có kiểm soát hoặc đưa vào validator/factory đã định nghĩa schema. Khi ghi model, dùng `validated()`/`safe()` hoặc DTO allowlist và không log raw payload chứa secret.

> [!NOTE]
> `all()` có thể trộn query string, body và file theo input contract của request. Trước `update()` hãy dùng `safe()->only()`/DTO allowlist và test field dư như `is_admin`, `tenant_id`, nested key và file upload; raw array không phải authorization decision.

| API | Ý nghĩa |
| --- | --- |
| `URL::signedRoute($name, $parameters)` | Tạo URL có chữ ký, thường không hết hạn |
| `URL::temporarySignedRoute($name, $expiration, $parameters)` | Chữ ký có hạn sử dụng |
| Middleware `signed` | Từ chối URL có signature không hợp lệ |
| `$request->hasValidSignature()` | Kiểm tra chữ ký ở code |
| `$request->hasValidSignatureWhileIgnoring([...])` | Bỏ qua query keys có thể thay đổi theo quy định |

Signed URL bảo vệ integrity của URL, không ẩn URL khỏi người nhận, không tự authorize user và có thể bị chuyển tiếp cho người khác trước khi hết hạn. Dùng expiry ngắn, HTTPS, scope resource rõ và thiết kế chống replay nếu hành động có side effect.

Chỉ dùng `hasValidSignatureWhileIgnoring()` cho query key không ảnh hưởng quyền/hành động (ví dụ analytics metadata). Các key bị bỏ qua không được bảo vệ bởi chữ ký; tuyệt đối không ignore `redirect`, resource ID, amount, action hay bất kỳ input nào làm thay đổi đích/hệ quả nghiệp vụ.

Chữ ký không bao phủ form/JSON body. Nếu endpoint signed đọc giá trị như email/recipient từ URL, lấy bằng `$request->query('email')`; `input()`, `all()` hoặc dynamic property có thể nhận giá trị body chưa ký và cho body ghi đè query. Tốt nhất signed action dùng route params/query đã ký làm nguồn duy nhất cho các tham số quyết định hành động.

```php
Gate::authorize('download', $document);

$url = URL::temporarySignedRoute(
    'documents.download',
    now()->addMinutes(5),
    ['document' => $document->getKey()],
);
// Output: canonical sample ở card `URL::temporarySignedRoute()` đã minh họa expiry; phần này chỉ nhấn mạnh route đích phải kiểm tra resource policy.
```

Route đích vẫn nên bind/scope lại document và áp rule cần thiết nếu link không phải bearer capability. Với signed download chủ ý cho guest, coi URL là credential tạm thời: expiry ngắn, không log query string và tránh cho endpoint sửa/xóa dữ liệu chỉ nhờ chữ ký.

## Khi dùng

Chỉ dùng để debug có kiểm soát hoặc đưa vào validator/factory đã định nghĩa schema. Khi ghi model, dùng `validated()`/`safe()` hoặc DTO allowlist và không log raw payload chứa secret.

## Khi không dùng

Với signed download chủ ý cho guest, coi URL là credential tạm thời: expiry ngắn, không log query string và tránh cho endpoint sửa/xóa dữ liệu chỉ nhờ chữ ký.

## API liên quan

- [Gate::allows($ability, $arguments)](./catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments)
- [Gate::denies(...)](./catalog-02-http-security-authorization-and-routing-gate-denies)
- [Gate::authorize(...)](./catalog-02-http-security-authorization-and-routing-gate-authorize)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/authorization-and-routing.md`.
- Bài nguồn: **Authorization, route middleware và request limits**; context: **Route metadata trên Laravel 13 / Signed URLs**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
