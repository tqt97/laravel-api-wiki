---
id: catalog-04-content-presentation-views-blade-and-components-js-from
title: Js::from
summary: "Tra cứu Js::from: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, js-from]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# Js::from

## Bản chất

`Js::from` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Cache và kiểm thử view / Chọn nhanh**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
<script>
    window.order = {{ Js::from($order) }};
</script>

// Output: dữ liệu được serialize/escape phù hợp ngữ cảnh JavaScript.
```

**Bản chất.** `Js::from()` chuẩn bị JSON-safe JavaScript expression để nhúng data PHP vào script, xử lý escaping tốt hơn nối chuỗi thủ công. Nó không biến dữ liệu thành authorization hoặc chống XSS ở mọi sink khác.

**Khi dùng.** Dùng khi Blade cần truyền data có cấu trúc vào inline script. Chỉ truyền field cần thiết, tránh serialize model graph/secret và ưu tiên external JSON endpoint cho payload lớn.

> [!NOTE]
> Khi kiểm tra, giá trị chứa quote, newline và `</script>` vẫn không phá script context; chỉ serialize field allowlist, không truyền cả model graph hoặc secret.

- Page layout tổng thể: `@extends`/sections; reusable UI block có input contract: component/slots.
- Data áp dụng cho mọi view: `View::share` với giá trị nhẹ; data theo một nhóm view: composer, có query budget.
- Hiển thị text: `{{ }}`; raw HTML chỉ sau sanitization đáng tin cậy.
- Data PHP trong JS: `Js::from`; không tự nối chuỗi vào script.
- Thêm script theo component: `@push`/`@stack`, cân nhắc `@pushOnce` khi render lặp.

## Khi dùng

Dùng khi Blade cần truyền data có cấu trúc vào inline script. Chỉ truyền field cần thiết, tránh serialize model graph/secret và ưu tiên external JSON endpoint cho payload lớn.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [view($name, $data)](./catalog-04-content-presentation-views-blade-and-components-view-name-data)
- [View::make(...)](./catalog-04-content-presentation-views-blade-and-components-view-make)
- [View::with($key, $value)](./catalog-04-content-presentation-views-blade-and-components-view-with-key-value)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/views-blade-and-components.md`.
- Bài nguồn: **Views, Blade và component APIs**; context: **Cache và kiểm thử view / Chọn nhanh**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
