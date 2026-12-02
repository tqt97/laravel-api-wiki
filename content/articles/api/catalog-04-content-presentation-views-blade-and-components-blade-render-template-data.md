---
id: catalog-04-content-presentation-views-blade-and-components-blade-render-template-data
title: Blade::render($template, $data)
summary: "Tra cứu Blade::render($template, $data): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, blade-render-template-data]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# Blade::render($template, $data)

## Bản chất

`Blade::render($template, $data)` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Layouts, sections và stacks / Blade directives và logic**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$html = Blade::render(
    '<h1>{{ $title }}</h1>',
    ['title' => $title],
    deleteCachedView: true,
);

// Output: HTML đã render; data được escape bởi {{ }}.
```

**Bản chất.** `Blade::render()` compile/render một Blade string tại runtime. Template string có thể chứa directive/PHP executable nên đây là execution boundary, không phải formatter an toàn cho template không tin cậy.

**Khi dùng.** Dùng cho template nội bộ đã được kiểm soát. Không nhận template từ user/CMS; truyền nội dung động qua data và tránh `{!! !!}` nếu chưa sanitize.

> [!NOTE]
> Khi kiểm tra, `{{ $title }}` escape text trong output còn directive/PHP trong template vẫn được thực thi. Template phải là source server-controlled; data user chỉ đi qua `$data`.

## Khi dùng

Dùng cho template nội bộ đã được kiểm soát. Không nhận template từ user/CMS; truyền nội dung động qua data và tránh `{!! !!}` nếu chưa sanitize.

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
