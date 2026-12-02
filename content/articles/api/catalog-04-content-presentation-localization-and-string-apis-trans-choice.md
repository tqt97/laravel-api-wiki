---
id: catalog-04-content-presentation-localization-and-string-apis-trans-choice
title: trans_choice()
summary: "Tra cứu trans_choice(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/localization-and-string-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, trans-choice]
related: [catalog-04-content-presentation-localization-and-string-apis-api-516, catalog-04-content-presentation-localization-and-string-apis-trans, catalog-04-content-presentation-localization-and-string-apis-app-setlocale]
updated: 2026-12-02
---
# trans_choice()

## Bản chất

`trans_choice()` là API được tách riêng từ bài **Localization, pluralization và String APIs**. Context nguồn: **Markdown thành HTML: API tiện nhưng cần policy XSS / So sánh thao tác chuỗi gần nghĩa**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$label = trans_choice('invoice.items', $itemCount, ['count' => $itemCount]);

// Output: translation segment được chọn theo count và plural rule của locale hiện tại.
```

**Bản chất.** `trans_choice()` chọn translation line theo số lượng và plural rule của locale; nó không chỉ nối số vào một message cố định.

**Khi dùng.** Dùng cho count-aware UI. Test locale có plural rule khác nhau; không dùng cho phép tính hoặc formatting số.

> [!NOTE]
> Khi kiểm tra, count boundary `0`, `1` và nhiều hơn chọn đúng translation segment của locale; placeholder `:count` phải được thay đúng và missing key phải có fallback rõ ràng.

## Khi dùng

Dùng cho count-aware UI. Test locale có plural rule khác nhau; không dùng cho phép tính hoặc formatting số.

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
