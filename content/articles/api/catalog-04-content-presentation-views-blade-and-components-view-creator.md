---
id: catalog-04-content-presentation-views-blade-and-components-view-creator
title: View::creator(...)
summary: "Tra cứu View::creator(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, view-creator]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# View::creator(...)

## Bản chất

`View::creator(...)` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Tạo và chọn view / `View::share`, composer và creator**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
View::creator('orders.show', function ($view): void {
    $view->with('renderVersion', config('app.version'));
});
// Output: callback chạy khi view instance được tạo, trước khi template render.
```

**Bản chất.** View creator chạy sớm hơn composer, tại thời điểm view object được tạo. Nó phù hợp metadata/presentation setup, không phải nơi hydrate domain state hoặc thay constructor dependency injection.

**Khi dùng.** Dùng `creator()` cho metadata/presentation default phải có ngay khi view instance được tạo, chẳng hạn feature flag hiển thị hoặc label tĩnh. Nếu data phụ thuộc query/render context, chuyển sang composer hoặc truyền explicit để lifecycle và query budget nhìn thấy được.

> [!NOTE]
> Khi kiểm tra, creator chạy cả khi view chưa render xong hoặc render bị bỏ; side effect của callback vì vậy không được coi là “view đã hiển thị cho user”.

- `View::share` đặt data cho nhiều view; chỉ chia sẻ giá trị nhỏ, ổn định. Đừng share toàn bộ authenticated model/request state trong app long-lived.
- `View::composer` chạy khi view sắp được render; hợp để gom presentation data dùng lặp lại trên một nhóm view. Composer có thể render nhiều lần và tạo N+1 nếu query không được batch/cache.
- `View::creator` chạy khi view object được tạo, sớm hơn composer; chọn theo lifecycle cần thiết, không dùng thay dependency injection cho business service.
- Wildcard composer `'*'` ảnh hưởng mọi view, kể cả partials/nested renders; query bên trong sẽ khuếch đại chi phí.

Nếu navigation cần số unread, hãy tải aggregate có giới hạn hoặc truyền từ request data layer; không để composer query từng item trong loop. Test số query và các view render lồng nhau.

## Khi dùng

Dùng `creator()` cho metadata/presentation default phải có ngay khi view instance được tạo, chẳng hạn feature flag hiển thị hoặc label tĩnh. Nếu data phụ thuộc query/render context, chuyển sang composer hoặc truyền explicit để lifecycle và query budget nhìn thấy được.

## Khi không dùng

Đừng share toàn bộ authenticated model/request state trong app long-lived. - `View::creator` chạy khi view object được tạo, sớm hơn composer; chọn theo lifecycle cần thiết, không dùng thay dependency injection cho business service.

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
