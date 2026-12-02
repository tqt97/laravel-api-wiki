---
id: catalog-04-content-presentation-views-blade-and-components-fragment
title: fragment(...)
summary: "Tra cứu fragment(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, fragment]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# fragment(...)

## Bản chất

`fragment(...)` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Layouts, sections và stacks / Blade directives và logic**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return view('dashboard', ['users' => $users])
    ->fragment('user-list');
// Output: response luôn chỉ chứa fragment user-list, không phụ thuộc request header.
```

**Bản chất.** `fragment()` cố định output vào một vùng `@fragment` của view, khác `fragmentIf()` ở chỗ không có nhánh full-view. Nó thay đổi response shape, không thay đổi data authorization hoặc cache key.

**Khi dùng.** Dùng cho endpoint/branch đã biết chắc client chỉ cần một fragment. Giữ fragment name ổn định và áp cùng tenant/user variation như full page.

> [!WARNING]
> Khi kiểm tra, fragment không thể trả nhầm full page khi caller gửi header khác; authorization vẫn chạy trước render và reverse proxy không được cache chung các fragment user-specific.

- `@can`, `@cannot`, `@auth`, `@guest` điều khiển hiển thị; đây là presentation, không thay authorization ở controller/route/action.
- `@error`, `@checked`, `@selected`, `@disabled` giảm boilerplate HTML form; vẫn validate ở request boundary.
- `@forelse` xử lý list rỗng ngay tại view; tránh gọi method gây query trong mỗi iteration.
- Custom `Blade::if()`/`Blade::directive()` tạo DSL toàn app; cần naming rõ, test compile/render và tránh directive thực thi I/O.
- `@php` cho phép PHP tùy ý trong template; giữ block ngắn, không biến view thành nơi chứa use case.

Trong Blade, tránh hidden side effects như mutate model, dispatch job hoặc gửi notification. Render có thể lặp trong test, nested view, error page hoặc fragment; side effect sẽ lặp ngoài dự kiến.

`Blade::render($template, $data)` compile Blade string tại runtime; vì template có directive/PHP executable, tuyệt đối không lấy template từ user/CMS không tin cậy. Truyền nội dung động qua `$data` rồi render bằng `{{ }}`; `deleteCachedView: true` chỉ quản lý file template tạm, không làm template an toàn hơn.

## Khi dùng

Dùng cho endpoint/branch đã biết chắc client chỉ cần một fragment. Giữ fragment name ổn định và áp cùng tenant/user variation như full page.

## Khi không dùng

- `@forelse` xử lý list rỗng ngay tại view; tránh gọi method gây query trong mỗi iteration. - Custom `Blade::if()`/`Blade::directive()` tạo DSL toàn app; cần naming rõ, test compile/render và tránh directive thực thi I/O.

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
