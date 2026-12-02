---
id: catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-js-from
title: Js::from()
summary: "Tra cứu Js::from(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Frontend & Extensibility
language: PHP
source: Laravel Framework 13.x / api-catalog/13-frontend-and-extensibility/vite-blade-and-frontend-adapters.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, frontend-and-extensibility, js-from]
related: [catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite-asset, catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite, catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite-content]
updated: 2026-12-02
---
# Js::from()

## Bản chất

`Js::from()` là API được tách riêng từ bài **Vite, Blade và frontend adapters**. Context nguồn: **Asset URL và entrypoint / Inline asset và JavaScript data**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$config = Js::from([
    'locale' => app()->getLocale(),
    'csrf' => csrf_token(),
]);
// Output: JavaScript expression được escape/serialize để đưa vào Blade context.
```

**Bản chất.** `Js::from()`/`@json` serialize data cho JavaScript context với escaping phù hợp hơn nối chuỗi thủ công. Chúng không authorize field, validate schema hoặc biến dữ liệu thành secret-safe.

**Khi dùng.** Dùng cho bootstrap data nhỏ đã allowlist; version schema và tách public props khỏi server config.

> [!IMPORTANT]
> Escape chống injection không đồng nghĩa được phép expose field. Test `</script>`, Unicode, null/number type và sensitive-field allowlist; không dùng `{!! !!}` để sửa lỗi serialize.

## Khi dùng

Dùng cho bootstrap data nhỏ đã allowlist; version schema và tách public props khỏi server config.

## Khi không dùng

Test `</script>`, Unicode, null/number type và sensitive-field allowlist; không dùng `{!!

## API liên quan

- [Vite::asset()](./catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite-asset)
- [@vite()](./catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite)
- [Vite::content()](./catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite-content)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/13-frontend-and-extensibility/vite-blade-and-frontend-adapters.md`.
- Bài nguồn: **Vite, Blade và frontend adapters**; context: **Asset URL và entrypoint / Inline asset và JavaScript data**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
