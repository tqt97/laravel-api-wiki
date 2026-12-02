---
id: catalog-04-content-presentation-views-blade-and-components-blade-if
title: Blade::if()
summary: "Tra cứu Blade::if(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, blade-if]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# Blade::if()

## Bản chất

`Blade::if()` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Layouts, sections và stacks / Blade directives và logic**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Blade::if('subscribed', fn (User $user) => $user->subscribed('pro'));

// resources/views/components/badge.blade.php
@subscribed
    <x-badge>Pro</x-badge>
@else
    <x-badge>Free</x-badge>
@endsubscribed

// Output: directive gọi predicate lúc render; không tự authorize action.
```

**Bản chất.** `Blade::if()` đăng ký conditional directive dựa trên callback/predicate. Predicate chạy ở thời điểm render và chỉ nên trả boolean; nó không tạo middleware hoặc policy.

**Khi dùng.** Dùng cho điều kiện lặp lại trong presentation. Quyền thật vẫn phải kiểm tra ở route/controller/Policy; tránh query DB hoặc mutate state trong predicate.

> [!NOTE]
> Khi kiểm tra, predicate được gọi ở thời điểm render và chỉ nhánh đúng được sinh HTML; người dùng không có quyền vẫn phải bị chặn ở route/policy dù markup bị ẩn.

## Khi dùng

Dùng cho điều kiện lặp lại trong presentation. Quyền thật vẫn phải kiểm tra ở route/controller/Policy; tránh query DB hoặc mutate state trong predicate.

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
