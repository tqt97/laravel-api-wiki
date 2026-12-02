---
id: catalog-02-http-security-authorization-and-routing-middleware-throttle-uploads
title: ->middleware('throttle:uploads')
summary: "Tra cứu ->middleware('throttle:uploads'): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, middleware-throttle-uploads]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# ->middleware('throttle:uploads')

## Bản chất

`->middleware('throttle:uploads')` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Gate và Policy / Route middleware và Laravel 13 attributes**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Route::post('/uploads', UploadController::class)
    ->middleware('throttle:uploads');
// Output: vượt named limiter trả 429; request trong quota đi tiếp.
```

**Bản chất.** `throttle` chạy named rate limiter đã đăng ký, thường dựa trên key động và cache store. Nó giới hạn admission theo request nhưng không tự giới hạn chi phí của một request đã được chấp nhận.


**Khi dùng.** Dùng cho upload, login, export hoặc endpoint tốn tài nguyên; thiết kế key theo user/IP/tenant, chọn shared atomic store cho nhiều node và trả `Retry-After`/headers nhất quán.

> [!NOTE]
> Test burst đồng thời, guest/authenticated key, tenant isolation và cache outage. Rate limit không thay payload limit, timeout, authorization hay queue backpressure.

## Khi dùng

Dùng cho upload, login, export hoặc endpoint tốn tài nguyên; thiết kế key theo user/IP/tenant, chọn shared atomic store cho nhiều node và trả `Retry-After`/headers nhất quán.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Gate::allows($ability, $arguments)](./catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments)
- [Gate::denies(...)](./catalog-02-http-security-authorization-and-routing-gate-denies)
- [Gate::authorize(...)](./catalog-02-http-security-authorization-and-routing-gate-authorize)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/authorization-and-routing.md`.
- Bài nguồn: **Authorization, route middleware và request limits**; context: **Gate và Policy / Route middleware và Laravel 13 attributes**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
