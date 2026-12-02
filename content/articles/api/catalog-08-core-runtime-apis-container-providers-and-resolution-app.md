---
id: catalog-08-core-runtime-apis-container-providers-and-resolution-app
title: app()
summary: "Tra cứu app(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/container-providers-and-resolution.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, app]
related: [catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-singleton]
updated: 2026-12-02
---
# app()

## Bản chất

`app()` là API được tách riêng từ bài **Service Container, Service Providers và dependency resolution**. Context nguồn: **Contextual binding và service registry / Resolve và invoke**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$container = app();
$report = app(ReportGenerator::class);
// Output: app() không đối số trả container; app(Foo::class) resolve Foo.
```

**Bản chất.** `app()` lấy application container khi không có argument và ủy quyền `make()` khi có abstract. Hai dạng có contract khác nhau: một dạng lấy container, một dạng lấy service.

**Khi dùng.** Dùng ở bootstrap/integration boundary. Trong domain service, constructor injection làm dependency explicit và dễ test hơn.

> [!NOTE]
> Nếu `app()` xuất hiện sâu trong domain layer, unit test thường phải boot container mới biết dependency nào được dùng; chuyển dependency đó vào constructor để graph và failure lộ ngay khi tạo object.

## Khi dùng

Dùng ở bootstrap/integration boundary. Trong domain service, constructor injection làm dependency explicit và dễ test hơn.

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
