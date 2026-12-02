---
id: catalog-04-content-presentation-views-blade-and-components-section
title: @section
summary: "Tra cứu @section: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, section]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# @section

## Bản chất

`@section` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Components, props, slots và attribute bag / Layouts, sections và stacks**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```blade
{{-- resources/views/orders/show.blade.php --}}
@extends('layouts.app')

@section('content')
    <h1>{{ $order->number }}</h1>
@endsection
{{-- Output: child view cung cấp content section cho layout parent. --}}
```

**Bản chất.** `@extends` chọn parent layout và `@section` ghi vùng nội dung mà `@yield` của parent đọc. Đây là compile-time view composition, không phải component props contract.

**Khi dùng.** Dùng cho page-level layout có vùng cố định. Với block UI tái sử dụng độc lập, component/slot thường làm ownership và input contract rõ hơn.

> [!NOTE]
> Khi kiểm tra, section name khớp `@yield` và layout không mất default content khi section optional. Đổi tên section là breaking change đối với layout/view pair.

## Khi dùng

Dùng cho page-level layout có vùng cố định. Với block UI tái sử dụng độc lập, component/slot thường làm ownership và input contract rõ hơn.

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
