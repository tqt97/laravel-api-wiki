---
id: catalog-04-content-presentation-views-blade-and-components-view-first
title: View::first(...)
summary: "Tra cứu View::first(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, view-first]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# View::first(...)

## Bản chất

`View::first(...)` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Bảng tổng quan API / Tạo và chọn view**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return View::first(
    ['themes.'.$theme.'.orders.show', 'orders.show'],
    $data,
);
// Output: view đầu tiên resolve được được chọn; candidate được đánh giá theo thứ tự.
```

**Bản chất.** `View::first()` kết hợp view resolution và fallback ordering. Nó không merge hai template, không validate theme name và không biến fallback thành feature flag an toàn.

**Khi dùng.** Dùng cho override theo package/theme với candidate names do server kiểm soát. Giữ fallback deterministic để deploy không thay đổi UI âm thầm.

> [!WARNING]
> Khi kiểm tra, custom view tồn tại thì default không render; khi custom thiếu, default phải tương thích cùng data contract. Không để user tự đưa candidate view name.

## Khi dùng

Dùng cho override theo package/theme với candidate names do server kiểm soát. Giữ fallback deterministic để deploy không thay đổi UI âm thầm.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [view($name, $data)](./catalog-04-content-presentation-views-blade-and-components-view-name-data)
- [View::make(...)](./catalog-04-content-presentation-views-blade-and-components-view-make)
- [View::with($key, $value)](./catalog-04-content-presentation-views-blade-and-components-view-with-key-value)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/views-blade-and-components.md`.
- Bài nguồn: **Views, Blade và component APIs**; context: **Bảng tổng quan API / Tạo và chọn view**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
