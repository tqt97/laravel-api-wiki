---
id: catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite-content
title: Vite::content()
summary: "Tra cứu Vite::content(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Frontend & Extensibility
language: PHP
source: Laravel Framework 13.x / api-catalog/13-frontend-and-extensibility/vite-blade-and-frontend-adapters.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, frontend-and-extensibility, vite-content]
related: [catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite-asset, catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite, catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-js-from]
updated: 2026-12-02
---
# Vite::content()

## Bản chất

`Vite::content()` là API được tách riêng từ bài **Vite, Blade và frontend adapters**. Context nguồn: **Asset URL và entrypoint / Inline asset và JavaScript data**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$inlineCss = Vite::content('resources/css/critical.css');
return response($inlineCss)->header('Content-Type', 'text/css; charset=UTF-8');
// Output: response chứa bytes asset đã build; memory/response size tăng theo file.
```

**Bản chất.** `Vite::content()` đọc nội dung asset để inline/đưa vào response. Nó không tự thêm CSP nonce, không sanitize nội dung và không tối ưu memory cho file lớn.

**Khi dùng.** Dùng cho critical CSS/inline asset nhỏ có policy rõ. Asset lớn nên dùng URL để browser cache riêng.

> [!WARNING]
> Inline content phải tương thích CSP, cache và response size. Không inline asset chứa secret/config nhạy cảm; test missing manifest và memory limit.

## Khi dùng

Dùng cho critical CSS/inline asset nhỏ có policy rõ. Asset lớn nên dùng URL để browser cache riêng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Vite::asset()](./catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite-asset)
- [@vite()](./catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite)
- [Js::from()](./catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-js-from)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/13-frontend-and-extensibility/vite-blade-and-frontend-adapters.md`.
- Bài nguồn: **Vite, Blade và frontend adapters**; context: **Asset URL và entrypoint / Inline asset và JavaScript data**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
