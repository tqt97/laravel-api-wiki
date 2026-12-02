---
id: catalog-04-content-presentation-views-blade-and-components-view-exists
title: View::exists(...)
summary: "Tra cứu View::exists(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, view-exists]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# View::exists(...)

## Bản chất

`View::exists(...)` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Bảng tổng quan API / Tạo và chọn view**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
if (View::exists('themes.'.$theme.'.orders.show')) {
    return view('themes.'.$theme.'.orders.show', $data);
}
// Output: boolean chỉ cho biết view name có thể được resolve; không render view.
```

**Bản chất.** `View::exists()` kiểm tra khả năng resolve view name trong các view paths hiện tại. Nó không kiểm tra authorization, data contract hay việc render có throw do template lỗi.

**Khi dùng.** Dùng cho theme/package fallback với danh sách view server-controlled. Không nhận view name tùy ý từ request để tránh path/view probing hoặc chọn template ngoài policy.

> [!NOTE]
> Khi kiểm tra, fallback chỉ chọn view trong allowlist và view tồn tại nhưng render lỗi vẫn đi qua error path riêng. `true` không phải bằng chứng template tương thích với `$data`.

## Khi dùng

Dùng cho theme/package fallback với danh sách view server-controlled. Không nhận view name tùy ý từ request để tránh path/view probing hoặc chọn template ngoài policy.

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
