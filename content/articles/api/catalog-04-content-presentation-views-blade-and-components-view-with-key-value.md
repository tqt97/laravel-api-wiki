---
id: catalog-04-content-presentation-views-blade-and-components-view-with-key-value
title: View::with($key, $value)
summary: "Tra cứu View::with($key, $value): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, view-with-key-value]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-exists]
updated: 2026-12-02
---
# View::with($key, $value)

## Bản chất

`View::with($key, $value)` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Bảng tổng quan API / Tạo và chọn view**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$view = View::make('orders.show', ['order' => $order])
    ->with('canRefund', $request->user()->can('refund', $order));
return $view;
// Output: key `canRefund` được thêm vào data của view instance hiện tại; không trở thành global view state.
```

**Bản chất.** `with()` thêm hoặc thay một key trên view instance đang được tạo; nó khác `View::share()` ở phạm vi request/view, không tự validate allowlist hay authorize giá trị.

**Khi dùng.** Dùng cho presentation data nhỏ thuộc đúng view response. Nếu nhiều controller/partial cùng cần data, chọn explicit view model hoặc composer có query budget rõ thay vì chain `with()` rải rác.

> [!NOTE]
> Khi kiểm tra, cùng view khác request không nhìn thấy key đã `with()` ở request trước; key collision phải được test vì giá trị thêm sau có thể ghi đè data cùng tên. `with()` không phải dependency injection hoặc policy boundary.

| API | Kết quả | Dùng khi / lưu ý |
| --- | --- | --- |
| `view($name, $data)` / `View::make(...)` | View object | Render response Blade; truyền DTO/allowlist data cần thiết |
| `View::exists($name)` | `bool` | Kiểm tra view override/plugin có tồn tại |
| `View::first([$custom, $default], $data)` | View object đầu tiên tồn tại | Package/theme fallback; danh sách fallback phải đáng tin cậy |
| `View::renderWhen($condition, $name, $data)` | Rendered string hoặc rỗng theo API | Chỉ dùng khi caller thật sự cần HTML string, không thay response view |
| `view(...)->with($key, $value)` | View object | Chaining data; `with` không phải nơi kiểm soát allowlist |

## Khi dùng

Dùng cho presentation data nhỏ thuộc đúng view response. Nếu nhiều controller/partial cùng cần data, chọn explicit view model hoặc composer có query budget rõ thay vì chain `with()` rải rác.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [view($name, $data)](./catalog-04-content-presentation-views-blade-and-components-view-name-data)
- [View::make(...)](./catalog-04-content-presentation-views-blade-and-components-view-make)
- [View::exists(...)](./catalog-04-content-presentation-views-blade-and-components-view-exists)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/views-blade-and-components.md`.
- Bài nguồn: **Views, Blade và component APIs**; context: **Bảng tổng quan API / Tạo và chọn view**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
