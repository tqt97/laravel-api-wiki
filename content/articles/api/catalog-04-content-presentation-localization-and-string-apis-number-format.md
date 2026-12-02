---
id: catalog-04-content-presentation-localization-and-string-apis-number-format
title: Number::format(...)
summary: "Tra cứu Number::format(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/localization-and-string-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, number-format]
related: [catalog-04-content-presentation-localization-and-string-apis-api-516, catalog-04-content-presentation-localization-and-string-apis-trans, catalog-04-content-presentation-localization-and-string-apis-app-setlocale]
updated: 2026-12-02
---
# Number::format(...)

## Bản chất

`Number::format(...)` là API được tách riêng từ bài **Localization, pluralization và String APIs**. Context nguồn: **Locale theo request và job / Date/number formatting**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$quantity = Number::format(1234567.5, locale: 'vi_VN');
// Output: số được format theo locale; kết quả là presentation string, không phải numeric value cho phép tính.
```

**Bản chất.** `Number::format()` format numeric value theo locale và precision/options đã chọn. Nó khác `Number::currency()` ở chỗ không thêm semantics currency nhưng vẫn có rounding/display policy.

**Khi dùng.** Dùng cho quantity, count hoặc number không mang đơn vị tiền. Giữ numeric value trong domain; chỉ gọi format tại response/view boundary.

> [!NOTE]
> Khi kiểm tra, cùng numeric value có grouping/decimal separator khác theo locale và rounding được khóa bằng test. Không parse lại presentation string để làm input domain nếu chưa biết locale.

## Khi dùng

Dùng cho quantity, count hoặc number không mang đơn vị tiền. Giữ numeric value trong domain; chỉ gọi format tại response/view boundary.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [__()](./catalog-04-content-presentation-localization-and-string-apis-api-516)
- [trans()](./catalog-04-content-presentation-localization-and-string-apis-trans)
- [App::setLocale(...)](./catalog-04-content-presentation-localization-and-string-apis-app-setlocale)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/localization-and-string-apis.md`.
- Bài nguồn: **Localization, pluralization và String APIs**; context: **Locale theo request và job / Date/number formatting**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
