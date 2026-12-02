---
id: catalog-04-content-presentation-localization-and-string-apis-str-markdown
title: Str::markdown()
summary: "Tra cứu Str::markdown(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/localization-and-string-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, str-markdown]
related: [catalog-04-content-presentation-localization-and-string-apis-api-516, catalog-04-content-presentation-localization-and-string-apis-trans, catalog-04-content-presentation-localization-and-string-apis-app-setlocale]
updated: 2026-12-02
---
# Str::markdown()

## Bản chất

`Str::markdown()` là API được tách riêng từ bài **Localization, pluralization và String APIs**. Context nguồn: **Markdown thành HTML: API tiện nhưng cần policy XSS / So sánh thao tác chuỗi gần nghĩa**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$html = Str::markdown($markdown, ['html_input' => 'strip']);

// Output: HTML từ Markdown theo policy; source không tin cậy vẫn cần sanitizer/allowlist phù hợp.
```

**Bản chất.** `Str::markdown()` chuyển Markdown thành HTML theo parser/options. Đây là compiler/parser, không phải XSS sanitizer mặc định cho mọi policy.

**Khi dùng.** Dùng cho content pipeline có policy HTML rõ; user-generated content cần strip/allowlist và sanitize URL/attributes.

> [!NOTE]
> Khi kiểm tra, raw HTML bị strip theo option đã cấu hình và unsafe link bị reject/neutralize theo policy; Markdown render không thay sanitizer cho HTML policy rộng hơn.

## Khi dùng

Dùng cho content pipeline có policy HTML rõ; user-generated content cần strip/allowlist và sanitize URL/attributes.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [__()](./catalog-04-content-presentation-localization-and-string-apis-api-516)
- [trans()](./catalog-04-content-presentation-localization-and-string-apis-trans)
- [App::setLocale(...)](./catalog-04-content-presentation-localization-and-string-apis-app-setlocale)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/localization-and-string-apis.md`.
- Bài nguồn: **Localization, pluralization và String APIs**; context: **Markdown thành HTML: API tiện nhưng cần policy XSS / So sánh thao tác chuỗi gần nghĩa**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
