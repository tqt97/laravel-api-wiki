---
id: catalog-04-content-presentation-views-blade-and-components-view-name-data
title: view($name, $data)
summary: "Tra cứu view($name, $data): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, view-name-data]
related: [catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value, catalog-04-content-presentation-views-blade-and-components-view-exists]
updated: 2026-12-02
---
# view($name, $data)

## Bản chất

`view($name, $data)` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Bảng tổng quan API / Tạo và chọn view**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$view = View::make('orders.show', ['order' => $order]);
return $view->with('canRefund', $request->user()->can('refund', $order));
// Output: View instance giữ template/data; response rendering xảy ra khi framework trả view.
```

**Bản chất.** `view()` là helper tạo view response/instance, còn `View::make()` là factory facade-level cho cùng boundary. Cả hai chỉ transport data vào template; chúng không tự query, authorize hay cache response.

**Khi dùng.** Dùng `view()` ở controller cho response thông thường; dùng `View::make()` khi cần thao tác view instance trước khi return hoặc trong abstraction presentation. Truyền DTO/allowlist thay vì cả aggregate graph.

> [!NOTE]
> Khi kiểm tra, policy/query đã chạy trước khi view được tạo và template nhận đúng data shape; view test không được coi là bằng chứng authorization hoặc browser rendering.

## Khi dùng

Dùng `view()` ở controller cho response thông thường; dùng `View::make()` khi cần thao tác view instance trước khi return hoặc trong abstraction presentation. Truyền DTO/allowlist thay vì cả aggregate graph.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [View::make(...)](./catalog-04-content-presentation-views-blade-and-components-view-make)
- [View::with($key, $value)](./catalog-04-content-presentation-views-blade-and-components-view-with-key-value)
- [View::exists(...)](./catalog-04-content-presentation-views-blade-and-components-view-exists)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/views-blade-and-components.md`.
- Bài nguồn: **Views, Blade và component APIs**; context: **Bảng tổng quan API / Tạo và chọn view**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
