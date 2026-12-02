---
id: catalog-04-content-presentation-localization-and-string-apis-carbon-translatedformat
title: Carbon::translatedFormat(...)
summary: "Tra cứu Carbon::translatedFormat(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/localization-and-string-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, carbon-translatedformat]
related: [catalog-04-content-presentation-localization-and-string-apis-api-516, catalog-04-content-presentation-localization-and-string-apis-trans, catalog-04-content-presentation-localization-and-string-apis-app-setlocale]
updated: 2026-12-02
---
# Carbon::translatedFormat(...)

## Bản chất

`Carbon::translatedFormat(...)` là API được tách riêng từ bài **Localization, pluralization và String APIs**. Context nguồn: **Locale theo request và job / Date/number formatting**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$label = Carbon::parse($order->created_at)
    ->setTimezone($user->timezone)
    ->locale($user->preferred_locale)
    ->translatedFormat('d F Y H:i');
// Output: timestamp hiển thị theo timezone và tên tháng/ngày của locale đã chọn.
```

**Bản chất.** `translatedFormat()` format một instant theo locale của Carbon; nó không đổi instant gốc và không tự giải quyết DST nếu timezone không phải IANA ID.

**Khi dùng.** Dùng ở presentation boundary sau khi lưu timestamp chuẩn. Tách timezone conversion khỏi locale selection để không suy diễn ngôn ngữ từ timezone.

> [!NOTE]
> Khi kiểm tra, cùng timestamp có thể đổi ngày/giờ khi timezone đổi nhưng không đổi instant; test boundary DST và locale thiếu translation riêng.

`Number::parse()`, `parseInt()` và `parseFloat()` hiểu dấu thập phân/phân nhóm theo locale; cùng chuỗi có thể cho giá trị khác nhau theo locale. Đây là parser presentation/input, không thay validation: ràng buộc format, range, precision và currency trước khi đưa vào domain. Không chuyển tiền qua float nếu invariant yêu cầu chính xác thập phân.

```php
Number::parse('10,123', locale: 'fr'); // 10.123
Number::parse('10,123', locale: 'en'); // 10123.0
// Output: cùng raw input có thể ra numeric value khác theo locale.
```

## Khi dùng

Dùng ở presentation boundary sau khi lưu timestamp chuẩn. Tách timezone conversion khỏi locale selection để không suy diễn ngôn ngữ từ timezone.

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
