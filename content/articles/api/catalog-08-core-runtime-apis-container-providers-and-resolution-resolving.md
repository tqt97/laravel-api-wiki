---
id: catalog-08-core-runtime-apis-container-providers-and-resolution-resolving
title: resolving()
summary: "Tra cứu resolving(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/container-providers-and-resolution.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, resolving]
related: [catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-singleton]
updated: 2026-12-02
---
# resolving()

## Bản chất

`resolving()` là API được tách riêng từ bài **Service Container, Service Providers và dependency resolution**. Context nguồn: **Contextual binding và service registry / Resolve và invoke**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
app()->resolving(ReportGenerator::class, function (ReportGenerator $report): void {
    $report->enableMetrics();
});

$report = app(ReportGenerator::class);
// Output: hook chạy khi ReportGenerator được resolve, trước khi caller nhận object.
```

**Bản chất.** `resolving()` đăng ký lifecycle hook trước khi resolution hoàn tất. Đây không phải domain event và chỉ chạy khi object đi qua container.

**Khi dùng.** Dùng cho instrumentation/decorator nhẹ hoặc cấu hình cross-cutting cần hoàn tất trước caller.

> [!WARNING]
> `new ReportGenerator` bypass hook. Hook global cũng có thể chạy nhiều lần với `bind()`; không đặt side effect nghiệp vụ hoặc request-dependent state vào đây.

## Khi dùng

Dùng cho instrumentation/decorator nhẹ hoặc cấu hình cross-cutting cần hoàn tất trước caller.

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
