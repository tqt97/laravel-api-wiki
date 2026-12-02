---
id: catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite-asset
title: Vite::asset()
summary: "Tra cứu Vite::asset(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Frontend & Extensibility
language: PHP
source: Laravel Framework 13.x / api-catalog/13-frontend-and-extensibility/vite-blade-and-frontend-adapters.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, frontend-and-extensibility, vite-asset]
related: [catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite, catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite-content, catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-js-from]
updated: 2026-12-02
---
# Vite::asset()

## Bản chất

`Vite::asset()` là API được tách riêng từ bài **Vite, Blade và frontend adapters**. Context nguồn: **Bảng tổng quan API / Asset URL và entrypoint**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$scriptUrl = Vite::asset('resources/js/app.js');
return response()->json(['script' => $scriptUrl]);
// Output: URL asset theo manifest/build hash hoặc dev-server configuration.
```

**Bản chất.** `Vite::asset()` tra một asset cụ thể và trả URL. Nó không inject thẻ script/style, không đảm bảo dependency graph và không tự authorize asset path.

**Khi dùng.** Dùng URL trong JSON, header, meta hoặc integration cần một asset cụ thể. Asset key phải nằm trong build contract.

> [!WARNING]
> HTML/manifest/chunk phải cùng deployment window. Rolling deploy xóa chunk cũ quá sớm có thể làm HTML cache nhận 404 dù manifest mới đúng.

## Khi dùng

Dùng URL trong JSON, header, meta hoặc integration cần một asset cụ thể. Asset key phải nằm trong build contract.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [@vite()](./catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite)
- [Vite::content()](./catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite-content)
- [Js::from()](./catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-js-from)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/13-frontend-and-extensibility/vite-blade-and-frontend-adapters.md`.
- Bài nguồn: **Vite, Blade và frontend adapters**; context: **Bảng tổng quan API / Asset URL và entrypoint**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
