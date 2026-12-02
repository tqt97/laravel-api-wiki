---
id: catalog-04-content-presentation-views-blade-and-components-fragmentif
title: fragmentIf()
summary: "Tra cứu fragmentIf(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, fragmentif]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# fragmentIf()

## Bản chất

`fragmentIf()` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Layouts, sections và stacks / Blade directives và logic**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = view('dashboard', ['users' => $users])
    ->fragmentIf($request->hasHeader('HX-Request'), 'user-list');

// Output: request htmx nhận fragment user-list, request thường nhận full view.
```

**Bản chất.** `fragmentIf()` chọn trả fragment khi điều kiện đúng, còn `fragment()` luôn giới hạn response vào fragment. Đây là output shaping, không phải authorization boundary.

**Khi dùng.** Dùng cho Turbo/htmx partial refresh. Giữ cùng data authorization và cache variation như full page; không cache fragment user-specific bằng URL chung.

> [!NOTE]
> Khi kiểm tra, header điều kiện trả đúng fragment `user-list`, còn request thường trả full view; authorization và cache variation của hai response phải tương đương.

## Khi dùng

Dùng cho Turbo/htmx partial refresh. Giữ cùng data authorization và cache variation như full page; không cache fragment user-specific bằng URL chung.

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
