---
id: catalog-04-content-presentation-views-blade-and-components-attributes-merge
title: $attributes->merge(...)
summary: "Tra cứu $attributes->merge(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, attributes-merge]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# $attributes->merge(...)

## Bản chất

`$attributes->merge(...)` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Blade escaping: `{{ }}` và `{!! !!}` / Components, props, slots và attribute bag**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```blade
<button {{ $attributes->merge(['type' => 'button'])->class(['btn', 'btn-primary' => $primary]) }}>
    {{ $slot }}
</button>
{{-- Output: default attribute/class được merge; caller override phải tuân component contract. --}}
```

**Bản chất.** Attribute bag gom các HTML attributes chưa được nhận như component prop; `merge()` đặt default còn `class()` hợp nhất class theo rule của component. Đây không phải validator cho arbitrary attribute.

**Khi dùng.** Dùng để tạo component có API HTML nhất quán. Whitelist/normalize `href`, `target`, `data-*` và style nếu caller có thể chịu ảnh hưởng từ user input.

> [!NOTE]
> Khi kiểm tra, caller override không thể đổi `type`/class theo cách phá contract hoặc chèn unsafe attribute; test cả default, override và slot escaping.

## Khi dùng

Dùng để tạo component có API HTML nhất quán. Whitelist/normalize `href`, `target`, `data-*` và style nếu caller có thể chịu ảnh hưởng từ user input.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
