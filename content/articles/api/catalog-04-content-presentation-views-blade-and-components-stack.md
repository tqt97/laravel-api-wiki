---
id: catalog-04-content-presentation-views-blade-and-components-stack
title: @stack
summary: "Tra cứu @stack: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, stack]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# @stack

## Bản chất

`@stack` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Components, props, slots và attribute bag / Layouts, sections và stacks**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```blade
{{-- child component/page --}}
@push('scripts')
    <script src="{{ Vite::asset('resources/js/order-chart.js') }}"></script>
@endpush

{{-- layout --}}
@stack('scripts')
{{-- Output: script được chèn tại vị trí stack; thứ tự render phụ thuộc view tree. --}}
```

**Bản chất.** `@push` ghi markup vào named stack, còn `@stack` quyết định vị trí output. Stack không phải dependency graph và không tự deduplicate nội dung khi component render lặp.

**Khi dùng.** Dùng cho asset/inline script phụ thuộc page/component. Đặt `@stack` ở vị trí layout ổn định và dùng `@once`/`@pushOnce` khi script không được lặp.

> [!WARNING]
> Khi kiểm tra, script xuất hiện đúng vị trí/thứ tự và không bị nhân bản khi component lặp. Không đặt secret hoặc authorization logic trong pushed client script.

## Khi dùng

Dùng cho asset/inline script phụ thuộc page/component. Đặt `@stack` ở vị trí layout ổn định và dùng `@once`/`@pushOnce` khi script không được lặp.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [view($name, $data)](./catalog-04-content-presentation-views-blade-and-components-view-name-data)
- [View::make(...)](./catalog-04-content-presentation-views-blade-and-components-view-make)
- [View::with($key, $value)](./catalog-04-content-presentation-views-blade-and-components-view-with-key-value)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/views-blade-and-components.md`.
- Bài nguồn: **Views, Blade và component APIs**; context: **Components, props, slots và attribute bag / Layouts, sections và stacks**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
