---
id: catalog-04-content-presentation-localization-and-string-apis-title
title: title()
summary: "Tra cứu title(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/localization-and-string-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, title]
related: [catalog-04-content-presentation-localization-and-string-apis-api-516, catalog-04-content-presentation-localization-and-string-apis-trans, catalog-04-content-presentation-localization-and-string-apis-app-setlocale]
updated: 2026-12-02
---
# title()

## Bản chất

`title()` là API được tách riêng từ bài **Localization, pluralization và String APIs**. Context nguồn: **Markdown thành HTML: API tiện nhưng cần policy XSS / So sánh thao tác chuỗi gần nghĩa**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$label = Str::of('api response status')->title()->toString();

// Output: title case heuristic; đây không phải localization engine.
```

**Bản chất.** `title()` viết hoa từ theo quy tắc đơn giản; nó khác `headline()` ở mục đích normalization và không hiểu thuật ngữ domain.

**Khi dùng.** Dùng cho label tạm/developer-facing text; dùng translation catalog cho nội dung user-facing ổn định.

> [!NOTE]
> Khi kiểm tra, title case chỉ áp dụng cho label tạm; text public cần translation key để không phụ thuộc heuristic viết hoa của helper.

| API | Kết quả | Dùng khi | Không nên nhầm với |
| --- | --- | --- | --- |
| `__()` | Translation string | UI/message theo locale | Escape/sanitize HTML |
| `trans_choice()` | Translation theo plural rule | Số lượng có grammar khác nhau | `count . ' items'` thủ công |
| `Number::currency()` | Chuỗi hiển thị tiền | Presentation | Phép tính/rounding domain |
| `Number::parse()` | Numeric value theo locale | Nhập chuỗi đã biết locale | Validation/tiền chính xác |
| `Str::slug()` | Slug | URL label | Unique key/authorization token |
| `Str::of()` | Fluent string object | Chuỗi biến đổi tuần tự | Validation/escaping boundary |
| `Str::markdown()` | HTML từ Markdown | Nội dung có policy HTML rõ | Sanitizer mặc định cho input không tin cậy |
| `Str::headline()` / `title()` | Human-readable title heuristic | Nhãn tạm | Từ điển thuật ngữ/brand editorial |

## Khi dùng

Dùng cho label tạm/developer-facing text; dùng translation catalog cho nội dung user-facing ổn định.

## Khi không dùng

| API | Kết quả | Dùng khi | Không nên nhầm với | | --- | --- | --- | --- | | `__()` | Translation string | UI/message theo locale | Escape/sanitize HTML | | `trans_choice()` | Translation theo plural rule | Số lượng có grammar khác nhau | `count .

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
