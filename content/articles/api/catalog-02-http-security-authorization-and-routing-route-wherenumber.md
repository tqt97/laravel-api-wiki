---
id: catalog-02-http-security-authorization-and-routing-route-wherenumber
title: Route::whereNumber()
summary: "Tra cứu Route::whereNumber(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, route-wherenumber]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# Route::whereNumber()

## Bản chất

`Route::whereNumber()` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Rate limiter HTTP / Route binding, scope và 404/403**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Route::get('/accounts/{account}/invoices/{invoice}', [InvoiceController::class, 'show'])
    ->whereNumber('invoice')
    ->scopeBindings()
    ->middleware(['auth', 'can:view,invoice']);
// Output: segment invoice không phải số bị loại trước; segment hợp lệ mới scope-bind và chạy policy.
```

**Bản chất.** `whereNumber()` chỉ giới hạn route segment theo numeric pattern trước binding/controller; nó không convert type, query database hay authorize actor.


**Khi dùng.** Dùng để loại input sai format sớm và tránh route collision. Sau đó vẫn resolve record, scope tenant và chạy Policy.

> [!NOTE]
> Test `/invoices/0012`, số âm, giá trị vượt giới hạn và route cạnh tranh để biết constraint nào match. `whereNumber()` chỉ lọc format segment; binding/existence và policy vẫn phải quyết định record có tồn tại và actor có quyền.

## Khi dùng

Dùng để loại input sai format sớm và tránh route collision. Sau đó vẫn resolve record, scope tenant và chạy Policy.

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
