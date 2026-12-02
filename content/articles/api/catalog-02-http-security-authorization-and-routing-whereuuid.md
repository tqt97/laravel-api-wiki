---
id: catalog-02-http-security-authorization-and-routing-whereuuid
title: whereUuid()
summary: "Tra cứu whereUuid(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, whereuuid]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# whereUuid()

## Bản chất

`whereUuid()` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Rate limiter HTTP / Route binding, scope và 404/403**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Route::get('/accounts/{account}/invoices/{invoice}', [InvoiceController::class, 'show'])
    ->whereUuid('invoice')
    ->scopeBindings()
    ->middleware(['auth', 'can:view,invoice']);
// Output: route chỉ match khi segment invoice đúng UUID format; UUID hợp lệ vẫn cần scope/policy.
```

**Bản chất.** `whereUuid()` kiểm tra syntax UUID trên URL segment; nó không kiểm tra version/ownership theo nghiệp vụ nếu route chỉ cần UUID tổng quát.


**Khi dùng.** Dùng để reject input sai trước implicit binding. Nếu UUID v4/v7 có ý nghĩa riêng, validate thêm domain constraint và vẫn scope theo parent/tenant.

> [!NOTE]
> Test uppercase/lowercase, malformed UUID, UUID hợp lệ khác tenant và binding missing. UUID khó đoán không phải authorization.

## Khi dùng

Dùng để reject input sai trước implicit binding. Nếu UUID v4/v7 có ý nghĩa riêng, validate thêm domain constraint và vẫn scope theo parent/tenant.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Gate::allows($ability, $arguments)](./catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments)
- [Gate::denies(...)](./catalog-02-http-security-authorization-and-routing-gate-denies)
- [Gate::authorize(...)](./catalog-02-http-security-authorization-and-routing-gate-authorize)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/authorization-and-routing.md`.
- Bài nguồn: **Authorization, route middleware và request limits**; context: **Rate limiter HTTP / Route binding, scope và 404/403**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
