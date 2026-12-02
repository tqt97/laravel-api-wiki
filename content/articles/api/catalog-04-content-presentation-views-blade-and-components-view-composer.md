---
id: catalog-04-content-presentation-views-blade-and-components-view-composer
title: View::composer(...)
summary: "Tra cứu View::composer(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, view-composer]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# View::composer(...)

## Bản chất

`View::composer(...)` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Tạo và chọn view / `View::share`, composer và creator**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
View::composer('layouts.navigation', NavigationComposer::class);
// Output: NavigationComposer được gọi khi matching view được tạo/render theo view lifecycle.
```

**Bản chất.** View composer là hook presentation chạy cho view đã đăng ký, thường để chuẩn bị data dùng lặp lại. Nó có thể chạy nhiều lần trong một response nếu partial được render nhiều lần.

**Khi dùng.** Dùng cho aggregate nhẹ, query đã batch và data ownership rõ của một nhóm view. Với page-specific data, truyền từ controller/service để query budget nhìn thấy ở call site.

> [!WARNING]
> Khi kiểm tra, render nested/loop không làm query count tăng theo số item; composer throw phải đi qua error policy của response. Không đặt mutation/dispatch trong composer vì render có thể lặp.

## Khi dùng

Dùng cho aggregate nhẹ, query đã batch và data ownership rõ của một nhóm view. Với page-specific data, truyền từ controller/service để query budget nhìn thấy ở call site.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [view($name, $data)](./catalog-04-content-presentation-views-blade-and-components-view-name-data)
- [View::make(...)](./catalog-04-content-presentation-views-blade-and-components-view-make)
- [View::with($key, $value)](./catalog-04-content-presentation-views-blade-and-components-view-with-key-value)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/views-blade-and-components.md`.
- Bài nguồn: **Views, Blade và component APIs**; context: **Tạo và chọn view / `View::share`, composer và creator**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
