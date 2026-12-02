---
id: catalog-04-content-presentation-localization-and-string-apis-str-slug
title: Str::slug()
summary: "Tra cứu Str::slug(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/localization-and-string-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, str-slug]
related: [catalog-04-content-presentation-localization-and-string-apis-api-516, catalog-04-content-presentation-localization-and-string-apis-trans, catalog-04-content-presentation-localization-and-string-apis-app-setlocale]
updated: 2026-12-02
---
# Str::slug()

## Bản chất

`Str::slug()` là API được tách riêng từ bài **Localization, pluralization và String APIs**. Context nguồn: **Markdown thành HTML: API tiện nhưng cần policy XSS / So sánh thao tác chuỗi gần nghĩa**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$slug = Str::slug('Laravel nâng cao: Queue & Cache', separator: '-');

// Output: candidate slug URL-friendly; uniqueness vẫn do database/collision policy đảm nhiệm.
```

**Bản chất.** `Str::slug()` chuẩn hóa text thành slug bằng transliteration/separator. Đây là heuristic presentation/URL helper, không phải collision-resistant identifier.

**Khi dùng.** Tạo candidate slug rồi enforce unique bằng database constraint/suffix. Không dùng làm secret hoặc authorization token.

> [!NOTE]
> Khi kiểm tra, cùng title tạo candidate slug ổn định theo separator, nhưng hai record trùng title vẫn phải qua unique constraint/collision strategy riêng.

## Khi dùng

Tạo candidate slug rồi enforce unique bằng database constraint/suffix. Không dùng làm secret hoặc authorization token.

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
