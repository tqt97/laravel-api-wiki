---
id: catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite
title: @vite()
summary: "Tra cứu @vite(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Frontend & Extensibility
language: PHP
source: Laravel Framework 13.x / api-catalog/13-frontend-and-extensibility/vite-blade-and-frontend-adapters.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, frontend-and-extensibility, vite]
related: [catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite-asset, catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite-content, catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-js-from]
updated: 2026-12-02
---
# @vite()

## Bản chất

`@vite()` là API được tách riêng từ bài **Vite, Blade và frontend adapters**. Context nguồn: **Bảng tổng quan API / Asset URL và entrypoint**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```blade
@vite(['resources/css/app.css', 'resources/js/app.js'])
{{-- Output: local dùng dev-server/HMR metadata; production dùng URL từ manifest và inject tags. --}}
```

**Bản chất.** `@vite()` là Blade integration cho entrypoint và dependency graph. Local/prod có lifecycle khác: dev server có thể phục vụ HMR, production đọc manifest/build output.

**Khi dùng.** Dùng trong layout/page entrypoint. Không thay bằng `Vite::asset()` nếu cần CSS/JS graph hoặc HMR.

> [!IMPORTANT]
> Test missing manifest, dev server unavailable, base URL, proxy/TLS và stale HTML trong rolling deploy. Hash chỉ giúp cache-busting khi artifact cũ còn được phục vụ tương thích.

## Khi dùng

Dùng trong layout/page entrypoint. Không thay bằng `Vite::asset()` nếu cần CSS/JS graph hoặc HMR.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Vite::asset()](./catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite-asset)
- [Vite::content()](./catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-vite-content)
- [Js::from()](./catalog-13-frontend-and-extensibility-vite-blade-and-frontend-adapters-js-from)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/13-frontend-and-extensibility/vite-blade-and-frontend-adapters.md`.
- Bài nguồn: **Vite, Blade và frontend adapters**; context: **Bảng tổng quan API / Asset URL và entrypoint**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
