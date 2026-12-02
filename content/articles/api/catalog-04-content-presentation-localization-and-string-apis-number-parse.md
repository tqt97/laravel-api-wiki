---
id: catalog-04-content-presentation-localization-and-string-apis-number-parse
title: Number::parse()
summary: "Tra cứu Number::parse(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/localization-and-string-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, number-parse]
related: [catalog-04-content-presentation-localization-and-string-apis-api-516, catalog-04-content-presentation-localization-and-string-apis-trans, catalog-04-content-presentation-localization-and-string-apis-app-setlocale]
updated: 2026-12-02
---
# Number::parse()

## Bản chất

`Number::parse()` là API được tách riêng từ bài **Localization, pluralization và String APIs**. Context nguồn: **Markdown thành HTML: API tiện nhưng cần policy XSS / So sánh thao tác chuỗi gần nghĩa**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$amount = Number::parse('1.234,56', locale: 'de_DE');

// Output: chuỗi được parse theo locale thành numeric value; input sai format phải bị validation reject.
```

**Bản chất.** `Number::parse()` diễn giải chuỗi number theo locale, ngược chiều với formatting. Locale là một phần của input contract.

**Khi dùng.** Dùng khi nhận số từ form/UI đã biết locale. Validate range/precision sau parse và không dùng float cho tiền exact.

> [!NOTE]
> Khi kiểm tra, chuỗi `1.234,56` được parse theo `de_DE` khác `en_US`; input sai locale/precision phải trở thành validation error trước domain calculation.

## Khi dùng

Dùng khi nhận số từ form/UI đã biết locale. Validate range/precision sau parse và không dùng float cho tiền exact.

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
