---
id: catalog-02-http-security-authorization-and-routing-url-temporarysignedroute-name-expiration-parameters
title: URL::temporarySignedRoute($name, $expiration, $parameters)
summary: "Tra cứu URL::temporarySignedRoute($name, $expiration, $parameters): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, url-temporarysignedroute-name-expiration-parameters]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# URL::temporarySignedRoute($name, $expiration, $parameters)

## Bản chất

`URL::temporarySignedRoute($name, $expiration, $parameters)` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Route metadata trên Laravel 13 / Signed URLs**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Gate::authorize('download', $document);

$url = URL::temporarySignedRoute(
    'documents.download',
    now()->addMinutes(5),
    ['document' => $document->getKey()],
);
// Output: policy pass tạo URL có expiry 5 phút; sau thời điểm đó signed middleware từ chối, còn route vẫn phải kiểm tra resource policy.
```

**Bản chất.** `temporarySignedRoute()` đưa thời điểm hết hạn vào signature để `signed` middleware kiểm tra; nó không lưu trạng thái đã dùng và không tự revoke một URL cụ thể.

**Khi dùng.** Dùng cho email verification, passwordless link hoặc download ngắn hạn. Nếu click phải dùng một lần, lưu nonce/consumed-at và invalidate ở domain layer sau khi signature hợp lệ.

> [!NOTE]
> Test đúng thời điểm `expires - 1s`, `expires` và `expires + 1s` với clock của app/proxy đồng bộ. TTL chỉ giới hạn thời gian dùng URL; nó không revoke URL đã phát và không thay rotation/revocation của credential.

## Khi dùng

Dùng cho email verification, passwordless link hoặc download ngắn hạn. Nếu click phải dùng một lần, lưu nonce/consumed-at và invalidate ở domain layer sau khi signature hợp lệ.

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
