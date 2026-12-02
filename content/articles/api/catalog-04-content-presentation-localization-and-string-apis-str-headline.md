---
id: catalog-04-content-presentation-localization-and-string-apis-str-headline
title: Str::headline()
summary: "Tra cứu Str::headline(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/localization-and-string-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, str-headline]
related: [catalog-04-content-presentation-localization-and-string-apis-api-516, catalog-04-content-presentation-localization-and-string-apis-trans, catalog-04-content-presentation-localization-and-string-apis-app-setlocale]
updated: 2026-12-02
---
# Str::headline()

## Bản chất

`Str::headline()` là API được tách riêng từ bài **Localization, pluralization và String APIs**. Context nguồn: **Markdown thành HTML: API tiện nhưng cần policy XSS / So sánh thao tác chuỗi gần nghĩa**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$label = Str::headline('payment_status');

// Output: nhãn dạng "Payment Status" theo heuristic; acronym/thuật ngữ domain có thể cần override.
```

**Bản chất.** `Str::headline()` chuyển delimiter/case thành nhãn dễ đọc cho UI. Nó không biết acronym, brand name hay grammar của locale.

**Khi dùng.** Dùng cho fallback label/admin tooling; UI public nên dùng translation key hoặc label biên tập thủ công.

> [!NOTE]
> Khi kiểm tra, delimiter được chuyển thành khoảng trắng và label đọc được; acronym/brand/domain term phải có translation hoặc dictionary riêng nếu heuristic cho kết quả sai.

## Khi dùng

Dùng cho fallback label/admin tooling; UI public nên dùng translation key hoặc label biên tập thủ công.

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
