---
id: catalog-04-content-presentation-localization-and-string-apis-str-limit
title: Str::limit(...)
summary: "Tra cứu Str::limit(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/localization-and-string-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, str-limit]
related: [catalog-04-content-presentation-localization-and-string-apis-api-516, catalog-04-content-presentation-localization-and-string-apis-trans, catalog-04-content-presentation-localization-and-string-apis-app-setlocale]
updated: 2026-12-02
---
# Str::limit(...)

## Bản chất

`Str::limit(...)` là API được tách riêng từ bài **Localization, pluralization và String APIs**. Context nguồn: **Number locale/currency có scope / String helpers và fluent `Str::of()`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$preview = Str::limit($description, 120, '…');
// Output: chuỗi presentation bị cắt theo semantics của helper và thêm ending; source text không bị thay đổi.
```

**Bản chất.** `Str::limit()` tạo preview text theo giới hạn ký tự/ending của helper; nó không hiểu grapheme cluster, HTML tree hay ngữ nghĩa accessibility của nội dung.

**Khi dùng.** Dùng cho plain-text preview tại presentation boundary. Với emoji/ngôn ngữ cần grapheme-aware truncation, HTML/Markdown hoặc nội dung cần giữ nguyên link/tag, dùng formatter chuyên biệt trước khi render.

> [!NOTE]
> Khi kiểm tra, output không vượt policy length nhưng không được cắt giữa HTML tag hoặc coi là bản tóm tắt ngữ nghĩa. Test Unicode combining mark, emoji và text đã chứa HTML trước khi đưa vào UI.

## Khi dùng

Dùng cho plain-text preview tại presentation boundary. Với emoji/ngôn ngữ cần grapheme-aware truncation, HTML/Markdown hoặc nội dung cần giữ nguyên link/tag, dùng formatter chuyên biệt trước khi render.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [__()](./catalog-04-content-presentation-localization-and-string-apis-api-516)
- [trans()](./catalog-04-content-presentation-localization-and-string-apis-trans)
- [App::setLocale(...)](./catalog-04-content-presentation-localization-and-string-apis-app-setlocale)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/localization-and-string-apis.md`.
- Bài nguồn: **Localization, pluralization và String APIs**; context: **Number locale/currency có scope / String helpers và fluent `Str::of()`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
