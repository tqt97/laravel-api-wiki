---
id: catalog-04-content-presentation-views-blade-and-components-blade-directive
title: Blade::directive()
summary: "Tra cứu Blade::directive(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, blade-directive]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# Blade::directive()

## Bản chất

`Blade::directive()` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Layouts, sections và stacks / Blade directives và logic**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Blade::directive('money', function (string $expression): string {
    return "<?php echo e(app(PriceFormatter::class)->format($expression)); ?>";
});

// Blade: @money($order->total)
// Output: compiler sinh PHP; cần clear/recompile view khi thay directive.
```

**Bản chất.** `Blade::directive()` mở rộng compiler bằng cách biến expression thành PHP code. Đây là compile-time DSL, không phải function runtime bình thường; output phải được escape đúng.

**Khi dùng.** Dùng cho syntax nhỏ, ổn định và có test compile/render. Nếu logic lớn, tạo component/view model/directive class thay vì nhúng PHP string khó refactor.

> [!NOTE]
> Khi kiểm tra, directive compile thành PHP hợp lệ và giá trị output được escape; đổi implementation phải clear/recompile view cache trước khi kiểm tra production artifact.

## Khi dùng

Dùng cho syntax nhỏ, ổn định và có test compile/render. Nếu logic lớn, tạo component/view model/directive class thay vì nhúng PHP string khó refactor.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [view($name, $data)](./catalog-04-content-presentation-views-blade-and-components-view-name-data)
- [View::make(...)](./catalog-04-content-presentation-views-blade-and-components-view-make)
- [View::with($key, $value)](./catalog-04-content-presentation-views-blade-and-components-view-with-key-value)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/views-blade-and-components.md`.
- Bài nguồn: **Views, Blade và component APIs**; context: **Layouts, sections và stacks / Blade directives và logic**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
