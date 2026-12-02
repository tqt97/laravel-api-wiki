---
id: catalog-04-content-presentation-views-blade-and-components-value
title: {{ $value }}
summary: "Tra cứu {{ $value }}: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, value]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# {{ $value }}

## Bản chất

`{{ $value }}` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **`View::share`, composer và creator / Blade escaping: `{{ }}` và `{!! !!}`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```blade
<p>{{ $comment }}</p>
{{-- Output: ký tự HTML trong comment được escape thành text. --}}
```

**Bản chất.** `{{ }}` là escaped output cho HTML text context. Nó giảm XSS ở đúng HTML text sink nhưng không tự xử lý URL, CSS, JavaScript hay authorization.

**Khi dùng.** Dùng cho text mặc định trong Blade. Với JavaScript/JSON, dùng `Js::from()`; với URL, dùng URL builder/attribute policy thay vì nối chuỗi raw.

> [!WARNING]
> Khi kiểm tra, input chứa `<script>` chỉ xuất hiện như text trong HTML; test riêng các sink khác vì escaping HTML text không bảo vệ mọi context.

## Khi dùng

Dùng cho text mặc định trong Blade. Với JavaScript/JSON, dùng `Js::from()`; với URL, dùng URL builder/attribute policy thay vì nối chuỗi raw.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [view($name, $data)](./catalog-04-content-presentation-views-blade-and-components-view-name-data)
- [View::make(...)](./catalog-04-content-presentation-views-blade-and-components-view-make)
- [View::with($key, $value)](./catalog-04-content-presentation-views-blade-and-components-view-with-key-value)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/views-blade-and-components.md`.
- Bài nguồn: **Views, Blade và component APIs**; context: **`View::share`, composer và creator / Blade escaping: `{{ }}` và `{!! !!}`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
