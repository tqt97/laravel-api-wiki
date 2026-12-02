---
id: catalog-08-core-runtime-apis-container-providers-and-resolution-afterresolving
title: afterResolving()
summary: "Tra cứu afterResolving(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/container-providers-and-resolution.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, afterresolving]
related: [catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-singleton]
updated: 2026-12-02
---
# afterResolving()

## Bản chất

`afterResolving()` là API được tách riêng từ bài **Service Container, Service Providers và dependency resolution**. Context nguồn: **Contextual binding và service registry / Resolve và invoke**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
app()->afterResolving(ReportGenerator::class, function (ReportGenerator $report): void {
    logger()->debug('report generator resolved');
});

$report = app(ReportGenerator::class);
// Output: callback chạy sau khi instance đã được dựng và trước khi caller tiếp tục.
```

**Bản chất.** `afterResolving()` quan sát hoặc thực hiện hậu cấu hình sau resolution. Constructor/factory vẫn phải chịu trách nhiệm invariant bắt buộc.

**Khi dùng.** Dùng cho telemetry hoặc integration đăng ký hậu kỳ.

> [!NOTE]
> Không dùng hook này để phát domain event hoặc gửi email: mỗi resolution lặp lại có thể lặp side effect.

## Khi dùng

Dùng cho telemetry hoặc integration đăng ký hậu kỳ.

## Khi không dùng

> [!NOTE] > Không dùng hook này để phát domain event hoặc gửi email: mỗi resolution lặp lại có thể lặp side effect.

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
