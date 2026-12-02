---
id: catalog-02-http-security-authorization-and-routing-url-signedroute-name-parameters
title: URL::signedRoute($name, $parameters)
summary: "Tra cứu URL::signedRoute($name, $parameters): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, url-signedroute-name-parameters]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# URL::signedRoute($name, $parameters)

## Bản chất

`URL::signedRoute($name, $parameters)` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Route metadata trên Laravel 13 / Signed URLs**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Gate::authorize('download', $document);

$url = URL::signedRoute(
    'documents.download',
    ['document' => $document->getKey()],
);
// Output: trả URL đã ký; thay đổi parameter làm signature không còn hợp lệ.
```

**Bản chất.** `signedRoute()` tạo URL có `signature` dựa trên route name/parameters và app key; nó bảo vệ integrity của URL nhưng không chứa session, actor hay one-time state.

**Khi dùng.** Dùng cho link bất biến như xác nhận/download khi không cần expiry hoặc muốn tự quản lý expiry. Resource riêng tư vẫn phải authorize sau middleware; nếu cần thời hạn dùng `temporarySignedRoute()`.

> [!NOTE]
> Signature bảo vệ integrity của URL chứ không che secret: query/route có thể nằm trong history, referrer và access log. Test copy URL sang tab khác, replay sau khi actor bị revoke và leak qua referrer; credential/PII không được đặt vào parameter.

## Khi dùng

Dùng cho link bất biến như xác nhận/download khi không cần expiry hoặc muốn tự quản lý expiry. Resource riêng tư vẫn phải authorize sau middleware; nếu cần thời hạn dùng `temporarySignedRoute()`.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
