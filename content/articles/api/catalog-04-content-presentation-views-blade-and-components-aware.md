---
id: catalog-04-content-presentation-views-blade-and-components-aware
title: @aware([...])
summary: "Tra cứu @aware([...]): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, aware]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# @aware([...])

## Bản chất

`@aware([...])` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Blade escaping: `{{ }}` và `{!! !!}` / Components, props, slots và attribute bag**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```blade
{{-- Parent component --}}
<x-menu color="indigo">
    <x-menu.item>Invoices</x-menu.item>
</x-menu>

{{-- Child component --}}
@aware(['color'])
<a class="text-{{ $color }}-600">{{ $slot }}</a>
{{-- Output: child đọc được color khi parent truyền tường minh qua component context. --}}
```

**Bản chất.** `@aware` cho child component đọc prop từ parent component context; nó không đọc arbitrary variable của view và default của parent không tự trở thành giá trị aware nếu chưa truyền đúng contract.

**Khi dùng.** Dùng cho component tree như menu/item cần shared visual context. Nếu child phụ thuộc authorization/business state, truyền data rõ hoặc dùng policy ở ngoài component tree.

> [!WARNING]
> Khi kiểm tra, child render độc lập phải có fallback khi không nằm trong parent aware context; không dùng `@aware` làm hidden dependency cho dữ liệu bảo mật.

## Khi dùng

Dùng cho component tree như menu/item cần shared visual context. Nếu child phụ thuộc authorization/business state, truyền data rõ hoặc dùng policy ở ngoài component tree.

## Khi không dùng

> [!WARNING] > Khi kiểm tra, child render độc lập phải có fallback khi không nằm trong parent aware context; không dùng `@aware` làm hidden dependency cho dữ liệu bảo mật.

## API liên quan

- [view($name, $data)](./catalog-04-content-presentation-views-blade-and-components-view-name-data)
- [View::make(...)](./catalog-04-content-presentation-views-blade-and-components-view-make)
- [View::with($key, $value)](./catalog-04-content-presentation-views-blade-and-components-view-with-key-value)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/views-blade-and-components.md`.
- Bài nguồn: **Views, Blade và component APIs**; context: **Blade escaping: `{{ }}` và `{!! !!}` / Components, props, slots và attribute bag**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
