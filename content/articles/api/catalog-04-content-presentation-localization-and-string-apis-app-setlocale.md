---
id: catalog-04-content-presentation-localization-and-string-apis-app-setlocale
title: App::setLocale(...)
summary: "Tra cứu App::setLocale(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/localization-and-string-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, app-setlocale]
related: [catalog-04-content-presentation-localization-and-string-apis-api-516, catalog-04-content-presentation-localization-and-string-apis-trans, catalog-04-content-presentation-localization-and-string-apis-number-format]
updated: 2026-12-02
---
# App::setLocale(...)

## Bản chất

`App::setLocale(...)` là API được tách riêng từ bài **Localization, pluralization và String APIs**. Context nguồn: **Translation line, fallback và placeholder / Locale theo request và job**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$previous = App::currentLocale();
App::setLocale($user->preferred_locale);
$subject = __('mail.invoice_ready');
App::setLocale($previous);
// Output: translation trong scope đọc locale của user; locale trước đó được khôi phục sau call path.
```

**Bản chất.** `App::setLocale()` đổi mutable locale của application context; nó ảnh hưởng các translation/format call sau đó trong cùng execution scope. Nó không tự lưu preference, không đổi timezone và không tự isolate long-lived worker.

**Khi dùng.** Dùng ở request/job boundary sau khi locale đã qua allowlist. Với nhiều locale trong một execution, ưu tiên truyền locale trực tiếp hoặc dùng scoped helper để tránh state leak.

> [!WARNING]
> Khi kiểm tra, request/job kế tiếp trở về locale mặc định hoặc locale riêng của nó; một exception giữa `setLocale()` và restore không được làm worker giữ locale cũ. Dùng `try/finally` hoặc middleware reset.

| Cơ chế | Phạm vi phù hợp | Lưu ý |
| --- | --- | --- |
| `App::setLocale()` | Ngôn ngữ hiện thời của app/request | Phải reset trong persistent worker |
| `App::setFallbackLocale()` / config fallback | Khi thiếu translation line | Không thay thế quy trình phát hiện key thiếu |
| `Notification::locale($locale)` | Locale riêng cho notification recipient | Tách khỏi global mutable locale |
| Carbon locale | Tên tháng/ngày, relative time | Locale format không tự đổi timezone |
| `Number::currency/format` | Format số/tiền | Locale/currency và precision là lựa chọn khác nhau |

Locale và timezone là hai dimension khác nhau. Lưu thời điểm chuẩn (thường UTC) rồi convert theo timezone user khi hiển thị; đừng suy locale từ timezone hoặc currency.

## Khi dùng

Dùng ở request/job boundary sau khi locale đã qua allowlist. Với nhiều locale trong một execution, ưu tiên truyền locale trực tiếp hoặc dùng scoped helper để tránh state leak.

## Khi không dùng

Lưu thời điểm chuẩn (thường UTC) rồi convert theo timezone user khi hiển thị; đừng suy locale từ timezone hoặc currency.

## API liên quan

- [__()](./catalog-04-content-presentation-localization-and-string-apis-api-516)
- [trans()](./catalog-04-content-presentation-localization-and-string-apis-trans)
- [Number::format(...)](./catalog-04-content-presentation-localization-and-string-apis-number-format)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/localization-and-string-apis.md`.
- Bài nguồn: **Localization, pluralization và String APIs**; context: **Translation line, fallback và placeholder / Locale theo request và job**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
