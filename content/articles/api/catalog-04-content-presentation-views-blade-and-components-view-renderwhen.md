---
id: catalog-04-content-presentation-views-blade-and-components-view-renderwhen
title: View::renderWhen(...)
summary: "Tra cứu View::renderWhen(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, view-renderwhen]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# View::renderWhen(...)

## Bản chất

`View::renderWhen(...)` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Bảng tổng quan API / Tạo và chọn view**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$html = View::renderWhen(
    $request->boolean('include_summary'),
    'orders._summary',
    ['order' => $order],
);
// Output: rendered string chỉ được tạo khi condition đúng; condition false trả output rỗng theo contract API.
```

**Bản chất.** `renderWhen()` tạo HTML string có điều kiện, khác `view()` ở chỗ caller nhận rendered content thay vì view response. Nó không tự escape ngoài behavior của template và không thay authorization.

**Khi dùng.** Dùng cho email/fragment/composed markup khi caller thật sự cần string. Với HTTP page response, trả view trực tiếp để giữ response/header/cache contract rõ.

> [!NOTE]
> Khi kiểm tra, condition false không query/mutate trong template và condition true render đúng data shape. Không dùng rendered string làm nơi chứa business side effect.

Controller nên resolve resource/authorize, sau đó truyền presentation data rõ ràng. Template không nên tự gọi query builder hoặc service mutation; điều đó làm query count, failure behavior và policy khó nhìn thấy ở route boundary.

## Khi dùng

Dùng cho email/fragment/composed markup khi caller thật sự cần string. Với HTTP page response, trả view trực tiếp để giữ response/header/cache contract rõ.

## Khi không dùng

Không dùng rendered string làm nơi chứa business side effect. Template không nên tự gọi query builder hoặc service mutation; điều đó làm query count, failure behavior và policy khó nhìn thấy ở route boundary.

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
