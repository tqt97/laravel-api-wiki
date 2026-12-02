---
id: catalog-04-content-presentation-localization-and-string-apis-number-currency
title: Number::currency()
summary: "Tra cứu Number::currency(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/localization-and-string-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, number-currency]
related: [catalog-04-content-presentation-localization-and-string-apis-api-516, catalog-04-content-presentation-localization-and-string-apis-trans, catalog-04-content-presentation-localization-and-string-apis-app-setlocale]
updated: 2026-12-02
---
# Number::currency()

## Bản chất

`Number::currency()` là API được tách riêng từ bài **Localization, pluralization và String APIs**. Context nguồn: **Markdown thành HTML: API tiện nhưng cần policy XSS / So sánh thao tác chuỗi gần nghĩa**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$display = Number::currency(1999.5, in: 'USD', locale: 'en_US');

// Output: chuỗi presentation theo locale/currency; giá trị này không dùng để cộng trừ.
```

**Bản chất.** `Number::currency()` dùng Intl để format amount theo currency/locale. Nó không thay money value object, rounding policy hay database precision.

**Khi dùng.** Tính toán bằng minor units/decimal domain service rồi mới format; không parse ngược chuỗi đã format để ghi database.

> [!NOTE]
> Khi kiểm tra, cùng amount nhưng locale/currency khác tạo string khác nhau theo contract hiển thị; không dùng output string để tính tổng hoặc ghi ngược vào database.

## Khi dùng

Tính toán bằng minor units/decimal domain service rồi mới format; không parse ngược chuỗi đã format để ghi database.

## Khi không dùng

```php $display = Number::currency(1999.5, in: 'USD', locale: 'en_US'); // Output: chuỗi presentation theo locale/currency; giá trị này không dùng để cộng trừ. > [!NOTE] > Khi kiểm tra, cùng amount nhưng locale/currency khác tạo string khác nhau theo contract hiển thị; không dùng output string để tính tổng hoặc ghi ngược vào database.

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
