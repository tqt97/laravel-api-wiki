---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-route-query
title: Route::query()
summary: "Tra cứu Route::query(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, route-query, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models]
updated: 2026-12-02
---
# Route::query()

## Bản chất

`Route::query()` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **Resolve model và parse input trong Form Request / HTTP QUERY và Markdown negotiation**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Route::query('/catalog/search', SearchCatalogController::class)
    ->middleware(['auth', 'throttle:search']);

// Output: HTTP QUERY /catalog/search được dispatch; GET cùng URI không match route này.
```

**Bản chất.** `Route::query()` đăng ký route cho HTTP method `QUERY`, hữu ích khi tiêu chí đọc cần truyền trong request body. Nó không biến request thành POST và không tự thay đổi auth, throttle, CSRF hay authorization.

**Khi dùng.** Chỉ dùng khi gateway, proxy, client SDK, OpenAPI tooling và observability hiểu method này. Với public API cần tương thích rộng, GET query string hoặc POST search body thường ít rủi ro hơn.

> [!WARNING]
> `Route::any()` hoặc route fallback có thể bắt `QUERY` trước route chuyên biệt. Test qua HTTP client và gateway thật, đồng thời kiểm tra web middleware; đừng chỉ assert router unit test.

## Khi dùng

Chỉ dùng khi gateway, proxy, client SDK, OpenAPI tooling và observability hiểu method này. Với public API cần tương thích rộng, GET query string hoặc POST search body thường ít rủi ro hơn.

## Khi không dùng

Test qua HTTP client và gateway thật, đồng thời kiểm tra web middleware; đừng chỉ assert router unit test.

## API liên quan

- [model()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model)
- [modelOrFail()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail)
- [models()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md`.
- Bài nguồn: **Các API Laravel 13 ít được chú ý**; context: **Resolve model và parse input trong Form Request / HTTP QUERY và Markdown negotiation**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
