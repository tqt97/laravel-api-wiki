---
id: catalog-04-content-presentation-views-blade-and-components-view-share
title: View::share
summary: "Tra cứu View::share: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, view-share]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# View::share

## Bản chất

`View::share` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Tạo và chọn view / `View::share`, composer và creator**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
// ServiceProvider::boot(): dữ liệu scalar/nhẹ dùng trên mọi view.
View::share('brandName', config('app.name'));

View::composer('layouts.navigation', NavigationComposer::class);
// Output: view bất kỳ đọc được brandName; navigation composer chỉ chạy khi layout navigation được render.
```

**Bản chất.** `View::share()` ghi global presentation data, còn `View::composer()` đăng ký callback/class chạy khi view matching được render. Hai API khác lifecycle và phạm vi; composer không phải dependency injection cho domain service.

**Khi dùng.** Share scalar/config ổn định; dùng composer cho data dùng chung theo nhóm view và truyền trực tiếp data theo trang khi có ownership rõ.

> [!NOTE]
> Khi kiểm tra, view thường nhận `brandName`, còn composer không chạy khi `layouts.navigation` không xuất hiện. Dữ liệu theo user/tenant phải được scope theo request và không được rò sang long-lived worker.

## Khi dùng

Share scalar/config ổn định; dùng composer cho data dùng chung theo nhóm view và truyền trực tiếp data theo trang khi có ownership rõ.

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
