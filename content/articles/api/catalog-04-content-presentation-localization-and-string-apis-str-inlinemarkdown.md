---
id: catalog-04-content-presentation-localization-and-string-apis-str-inlinemarkdown
title: Str::inlineMarkdown(...)
summary: "Tra cứu Str::inlineMarkdown(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/localization-and-string-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, str-inlinemarkdown]
related: [catalog-04-content-presentation-localization-and-string-apis-api-516, catalog-04-content-presentation-localization-and-string-apis-trans, catalog-04-content-presentation-localization-and-string-apis-app-setlocale]
updated: 2026-12-02
---
# Str::inlineMarkdown(...)

## Bản chất

`Str::inlineMarkdown(...)` là API được tách riêng từ bài **Localization, pluralization và String APIs**. Context nguồn: **String helpers và fluent `Str::of()` / Markdown thành HTML: API tiện nhưng cần policy XSS**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$inline = Str::inlineMarkdown($userLabel, ['html_input' => 'strip']);
// Output: Markdown được render ở inline context; không tạo block-level HTML như full Markdown renderer.
```

**Bản chất.** `inlineMarkdown()` dùng cho nội dung nằm trong một dòng/inline container; nó vẫn là HTML output và vẫn chịu policy về raw HTML, link và user input.

**Khi dùng.** Dùng cho label/comment ngắn cần emphasis hoặc link inline. Với body content, dùng `markdown()` và sanitize theo policy đầy đủ.

> [!WARNING]
> Khi kiểm tra, input chứa block marker/HTML không làm vỡ layout inline hoặc tạo sink XSS ngoài policy. “Inline” chỉ mô tả output shape, không phải security guarantee.

## Khi dùng

Dùng cho label/comment ngắn cần emphasis hoặc link inline. Với body content, dùng `markdown()` và sanitize theo policy đầy đủ.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [__()](./catalog-04-content-presentation-localization-and-string-apis-api-516)
- [trans()](./catalog-04-content-presentation-localization-and-string-apis-trans)
- [App::setLocale(...)](./catalog-04-content-presentation-localization-and-string-apis-app-setlocale)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/localization-and-string-apis.md`.
- Bài nguồn: **Localization, pluralization và String APIs**; context: **String helpers và fluent `Str::of()` / Markdown thành HTML: API tiện nhưng cần policy XSS**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
