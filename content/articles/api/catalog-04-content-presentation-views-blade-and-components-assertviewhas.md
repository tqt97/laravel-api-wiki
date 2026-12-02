---
id: catalog-04-content-presentation-views-blade-and-components-assertviewhas
title: assertViewHas(...)
summary: "Tra cứu assertViewHas(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, assertviewhas]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# assertViewHas(...)

## Bản chất

`assertViewHas(...)` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Blade fragments cho Turbo/htmx / Cache và kiểm thử view**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$this->view('orders.index', ['orders' => $orders])
    ->assertViewHas('orders', fn ($value) => $value->count() === 3);

// Output: test fail nếu view data thiếu hoặc không đúng predicate.
```

**Bản chất.** `assertViewHas()` kiểm tra data được truyền vào view test, không kiểm tra HTML đã render, escaping hoặc browser layout.

**Khi dùng.** Dùng để kiểm tra view model contract; kết hợp `assertSee()`/`assertSeeInOrder()` cho output và test component khi cần kiểm tra markup.

> [!NOTE]
> Khi kiểm tra, test fail khi key view thiếu hoặc predicate trả false; assertion này không kiểm tra HTML escaping, HTTP cache header hay layout browser.

- `php artisan view:cache` compile view cho deploy; chạy sau khi artifact/config/dependencies đúng. `view:clear` xóa compiled view cache khi cần khôi phục.
- View cache chỉ là compiled templates, không phải response/data cache; không làm query/composer tự nhanh hơn.
- Dùng `$this->view('orders.show', $data)->assertSee(...)`/`assertViewHas(...)` để kiểm tra output contract; với XSS-sensitive data hãy assert giá trị đã escape.
- Component test kiểm tra props, slots, class merge và conditional output. Snapshot HTML rộng thường dễ nhiễu khi markup đổi.
- Ghi nhận query count khi render layouts/composers để bắt N+1; component lặp trong list là hotspot phổ biến.

## Khi dùng

Dùng để kiểm tra view model contract; kết hợp `assertSee()`/`assertSeeInOrder()` cho output và test component khi cần kiểm tra markup.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [view($name, $data)](./catalog-04-content-presentation-views-blade-and-components-view-name-data)
- [View::make(...)](./catalog-04-content-presentation-views-blade-and-components-view-make)
- [View::with($key, $value)](./catalog-04-content-presentation-views-blade-and-components-view-with-key-value)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/views-blade-and-components.md`.
- Bài nguồn: **Views, Blade và component APIs**; context: **Blade fragments cho Turbo/htmx / Cache và kiểm thử view**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
