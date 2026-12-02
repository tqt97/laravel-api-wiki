---
id: catalog-04-content-presentation-localization-and-string-apis-trans
title: trans()
summary: "Tra cứu trans(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/localization-and-string-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, trans]
related: [catalog-04-content-presentation-localization-and-string-apis-api-516, catalog-04-content-presentation-localization-and-string-apis-app-setlocale, catalog-04-content-presentation-localization-and-string-apis-number-format]
updated: 2026-12-02
---
# trans()

## Bản chất

`trans()` là API được tách riêng từ bài **Localization, pluralization và String APIs**. Context nguồn: **Bảng tổng quan API / Translation line, fallback và placeholder**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$message = __('orders.placed', ['number' => $order->number]);
$sameMessage = trans('orders.placed', ['number' => $order->number]);
// Output: hai helper lấy cùng translation key; placeholder được thay ở bước translation, không tự HTML-escape.
```

**Bản chất.** `__()` và `trans()` là hai entrypoint tương đương để lấy một translation line, khác `trans_choice()` ở chỗ không chọn plural segment theo count. Translation trả text/HTML theo file ngôn ngữ; sink render vẫn chịu trách nhiệm escaping.

**Khi dùng.** Dùng key ổn định cho label/message theo locale. Dữ liệu placeholder phải được format theo context và không được coi translation file là sanitizer cho HTML từ user.

> [!WARNING]
> Khi kiểm tra, missing key, fallback locale và placeholder mismatch được phát hiện trong test; output HTML không được chèn raw user input chỉ vì nó nằm trong translation string.

Laravel 13 skeleton không tạo sẵn `lang/`; chạy `php artisan lang:publish` khi cần file ngôn ngữ mặc định, hoặc tạo cấu trúc app riêng. Chỉ nhận locale từ allowlist để tránh URL/user preference tùy ý đổi toàn bộ định dạng hoặc truy cập locale chưa được hỗ trợ:

```php
$supported = ['vi', 'en'];
$locale = in_array($user->preferred_locale, $supported, true)
    ? $user->preferred_locale
    : 'vi';

App::setLocale($locale);
// Output: application locale chỉ nhận một trong allowlist `vi`/`en`.
```

## Khi dùng

Dùng key ổn định cho label/message theo locale. Dữ liệu placeholder phải được format theo context và không được coi translation file là sanitizer cho HTML từ user.

## Khi không dùng

Chỉ nhận locale từ allowlist để tránh URL/user preference tùy ý đổi toàn bộ định dạng hoặc truy cập locale chưa được hỗ trợ: ```php $supported = ['vi', 'en']; $locale = in_array($user->preferred_locale, $supported, true)     ?

## API liên quan

- [__()](./catalog-04-content-presentation-localization-and-string-apis-api-516)
- [App::setLocale(...)](./catalog-04-content-presentation-localization-and-string-apis-app-setlocale)
- [Number::format(...)](./catalog-04-content-presentation-localization-and-string-apis-number-format)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/localization-and-string-apis.md`.
- Bài nguồn: **Localization, pluralization và String APIs**; context: **Bảng tổng quan API / Translation line, fallback và placeholder**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
