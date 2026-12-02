---
id: catalog-04-content-presentation-views-blade-and-components-fragments
title: fragments()
summary: "Tra cứu fragments(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, fragments]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# fragments()

## Bản chất

`fragments()` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Layouts, sections và stacks / Blade directives và logic**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = view('dashboard', $data)->fragments(['user-list', 'notifications']);

// Output: response chứa nhiều fragment được chọn; thứ tự/tên là public contract với client.
```

**Bản chất.** `fragments()` trả nhiều vùng fragment từ cùng view theo danh sách tên. Mỗi fragment vẫn chạy trong cùng view/data context và không tự tạo isolation cho tenant/user.

**Khi dùng.** Dùng khi client cần cập nhật nhiều vùng trong một request. Đặt tên fragment ổn định và test response khi fragment thiếu hoặc request không hỗ trợ.

> [!NOTE]
> Khi kiểm tra, response chỉ chứa các fragment được yêu cầu theo tên ổn định; fragment thiếu phải có behavior được định nghĩa thay vì silently trả dữ liệu tenant khác.

## Khi dùng

Dùng khi client cần cập nhật nhiều vùng trong một request. Đặt tên fragment ổn định và test response khi fragment thiếu hoặc request không hỗ trợ.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [view($name, $data)](./catalog-04-content-presentation-views-blade-and-components-view-name-data)
- [View::make(...)](./catalog-04-content-presentation-views-blade-and-components-view-make)
- [View::with($key, $value)](./catalog-04-content-presentation-views-blade-and-components-view-with-key-value)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/views-blade-and-components.md`.
- Bài nguồn: **Views, Blade và component APIs**; context: **Layouts, sections và stacks / Blade directives và logic**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
