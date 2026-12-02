---
id: catalog-04-content-presentation-localization-and-string-apis-str-of
title: Str::of()
summary: "Tra cứu Str::of(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/localization-and-string-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, str-of]
related: [catalog-04-content-presentation-localization-and-string-apis-api-516, catalog-04-content-presentation-localization-and-string-apis-trans, catalog-04-content-presentation-localization-and-string-apis-app-setlocale]
updated: 2026-12-02
---
# Str::of()

## Bản chất

`Str::of()` là API được tách riêng từ bài **Localization, pluralization và String APIs**. Context nguồn: **Markdown thành HTML: API tiện nhưng cần policy XSS / So sánh thao tác chuỗi gần nghĩa**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$normalized = Str::of($title)
    ->squish()
    ->lower()
    ->replaceMatches('/[^a-z0-9 ]+/i', '');

// Output: Stringable chain; gọi ->toString() khi cần scalar string.
```

**Bản chất.** `Str::of()` tạo `Stringable`, cho phép xâu chuỗi transformation mà chưa cần tạo output ở từng bước. Nó không tự validate encoding hay HTML safety.

**Khi dùng.** Dùng cho pipeline biến đổi local; chốt normalization policy trước khi lưu và không dùng thay validation schema.

> [!NOTE]
> Khi kiểm tra, mỗi bước chain trả `Stringable` và output cuối có normalization đúng policy; regex/locale không được bị hiểu nhầm là validation đầy đủ.

## Khi dùng

Dùng cho pipeline biến đổi local; chốt normalization policy trước khi lưu và không dùng thay validation schema.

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
