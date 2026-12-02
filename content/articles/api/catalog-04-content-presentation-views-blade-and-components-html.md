---
id: catalog-04-content-presentation-views-blade-and-components-html
title: {!! $html !!}
summary: "Tra cứu {!! $html !!}: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, html]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# {!! $html !!}

## Bản chất

`{!! $html !!}` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **`View::share`, composer và creator / Blade escaping: `{{ }}` và `{!! !!}`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```blade
<article>{!! $sanitizedHtml !!}</article>
{{-- Output: HTML được render raw; mọi safety guarantee phụ thuộc sanitizer/allowlist trước đó. --}}
```

**Bản chất.** `{!! !!}` cố ý bỏ escaping. Nó phù hợp với HTML đã được sanitize và có ownership/policy rõ; framework không thể biết string đã trusted hay chưa.

**Khi dùng.** Chỉ dùng cho output từ sanitizer/renderer server-controlled. Không dùng trực tiếp với user input, translation chưa kiểm soát hoặc Markdown chưa qua policy.

> [!WARNING]
> Khi kiểm tra, payload chứa event handler, unsafe URL và raw tag bị sanitizer loại bỏ trước khi tới Blade. Nếu không có sanitizer evidence, dùng `{{ }}`.

`{{ }}` escape output theo HTML context, giúp giảm XSS khi hiển thị text. `{!! !!}` chủ động bỏ escaping; chỉ dùng với HTML đã sanitize bằng allowlist phù hợp. Trusted HTML storage vẫn có thể trở thành nguy hiểm khi sanitizer/policy đổi; cân nhắc sanitize lúc render theo policy hiện hành.

Escaping HTML text không tự bảo vệ mọi context: JavaScript, CSS, URL, event-handler attribute và JSON cần encoding phù hợp. Dùng `Js::from()` khi truyền data PHP an toàn vào JavaScript; card `Js::from` bên dưới giữ sample duy nhất cho boundary này. Không tự nối giá trị user vào `<script>`.

## Khi dùng

Chỉ dùng cho output từ sanitizer/renderer server-controlled. Không dùng trực tiếp với user input, translation chưa kiểm soát hoặc Markdown chưa qua policy.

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
