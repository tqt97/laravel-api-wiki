---
id: catalog-04-content-presentation-views-blade-and-components-props
title: @props([...])
summary: "Tra cứu @props([...]): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, props]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# @props([...])

## Bản chất

`@props([...])` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Blade escaping: `{{ }}` và `{!! !!}` / Components, props, slots và attribute bag**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```blade
@props(['type' => 'info', 'message'])

<div class="alert alert-{{ $type }}">
    {{ $message }}
</div>
{{-- Output: type/message là component data; attributes còn lại nằm trong $attributes. --}}
```

**Bản chất.** `@props` khai báo input contract cho anonymous component và tách prop khỏi HTML attribute bag. Default chỉ áp dụng trong component đó, không tự truyền prop cho child component.

**Khi dùng.** Dùng cho component nhỏ có props rõ ràng. Validate/normalize giá trị ở component class hoặc caller; không coi `@props` là request validation.

> [!NOTE]
> Khi kiểm tra, prop thiếu bắt buộc hoặc sai type có outcome rõ, caller attributes không bị nuốt vào message và text prop được escape khi render.

## Khi dùng

Dùng cho component nhỏ có props rõ ràng. Validate/normalize giá trị ở component class hoặc caller; không coi `@props` là request validation.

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
