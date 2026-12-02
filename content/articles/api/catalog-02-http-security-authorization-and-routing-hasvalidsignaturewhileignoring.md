---
id: catalog-02-http-security-authorization-and-routing-hasvalidsignaturewhileignoring
title: hasValidSignatureWhileIgnoring()
summary: "Tra cứu hasValidSignatureWhileIgnoring(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, hasvalidsignaturewhileignoring]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# hasValidSignatureWhileIgnoring()

## Bản chất

`hasValidSignatureWhileIgnoring()` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Route metadata trên Laravel 13 / Signed URLs**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$isValid = $request->hasValidSignatureWhileIgnoring([
    'utm_source',
    'utm_campaign',
]);

abort_unless($isValid, 403);
// Output: true nếu chữ ký hợp lệ sau khi loại đúng hai key tracking khỏi phép kiểm.
```

**Bản chất.** `hasValidSignatureWhileIgnoring()` loại một số query key khỏi integrity proof; mọi key bị ignore đều có thể bị caller sửa mà signature vẫn hợp lệ.

**Khi dùng.** Chỉ ignore tracking metadata như `utm_*` hoặc analytics token. Nếu key ảnh hưởng resource, số tiền, action, tenant hoặc redirect, hãy để nó nằm trong chữ ký và validate server-side.

> [!NOTE]
> Viết regression test đổi từng key bị ignore và từng key được ký. Một danh sách ignore quá rộng biến signed URL thành allowlist giả.

## Khi dùng

Chỉ ignore tracking metadata như `utm_*` hoặc analytics token. Nếu key ảnh hưởng resource, số tiền, action, tenant hoặc redirect, hãy để nó nằm trong chữ ký và validate server-side.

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
