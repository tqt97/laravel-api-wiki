---
id: catalog-08-core-runtime-apis-container-providers-and-resolution-app-make
title: App::make()
summary: "Tra cứu App::make(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/container-providers-and-resolution.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, app-make]
related: [catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-singleton]
updated: 2026-12-02
---
# App::make()

## Bản chất

`App::make()` là API được tách riêng từ bài **Service Container, Service Providers và dependency resolution**. Context nguồn: **Contextual binding và service registry / Resolve và invoke**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$report = App::make(ReportGenerator::class);
$job = app()->makeWith(GenerateReport::class, ['reportId' => $reportId]);
// Output: App::make tương đương resolve qua facade; makeWith truyền override theo tên constructor parameter.
```

**Bản chất.** `App::make()` là facade syntax cho container resolution. `makeWith()` resolve class nhưng override một phần constructor arguments; dependency còn lại vẫn do container dựng.

**Khi dùng.** Dùng `makeWith()` cho primitive runtime thật sự thuộc constructor contract, không dùng để truyền payload tùy ý vào object.

> [!WARNING]
> Tên và type của override phải khớp signature. Nếu cần nhiều runtime parameter, factory/DTO thường làm contract rõ hơn makeWith rải rác.

## Khi dùng

Dùng `makeWith()` cho primitive runtime thật sự thuộc constructor contract, không dùng để truyền payload tùy ý vào object.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [app(Concrete::class)](./catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class)
- [bind(Abstract::class, Concrete::class)](./catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class)
- [singleton()](./catalog-08-core-runtime-apis-container-providers-and-resolution-singleton)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/08-core-runtime-apis/container-providers-and-resolution.md`.
- Bài nguồn: **Service Container, Service Providers và dependency resolution**; context: **Contextual binding và service registry / Resolve và invoke**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
