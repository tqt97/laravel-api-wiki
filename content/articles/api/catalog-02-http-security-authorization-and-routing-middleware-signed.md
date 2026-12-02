---
id: catalog-02-http-security-authorization-and-routing-middleware-signed
title: ->middleware('signed')
summary: "Tra cứu ->middleware('signed'): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, middleware-signed]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# ->middleware('signed')

## Bản chất

`->middleware('signed')` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Gate và Policy / Route middleware và Laravel 13 attributes**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Route::get('/invoices/{invoice}/download', DownloadController::class)
    ->middleware('signed');
// Output: URL sai/hết hạn bị từ chối trước action; URL hợp lệ mới đi tiếp.
```

**Bản chất.** `signed` xác minh signature trên route/parameters và, nếu có, expiry; nó không bind URL với actor, không chống dùng lại và không ký body POST.


**Khi dùng.** Dùng cho download/verification link có thể chia sẻ trong thời gian ngắn. Với side effect hoặc resource riêng tư, thêm ownership check, nonce/consumption state và authorization ở action.

> [!NOTE]
> Test sửa query, sai host/scheme, hết hạn và replay cùng một URL. URL hợp lệ chỉ chứng minh integrity, không chứng minh người gọi hiện tại được quyền dùng resource.

## Khi dùng

Dùng cho download/verification link có thể chia sẻ trong thời gian ngắn. Với side effect hoặc resource riêng tư, thêm ownership check, nonce/consumption state và authorization ở action.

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
