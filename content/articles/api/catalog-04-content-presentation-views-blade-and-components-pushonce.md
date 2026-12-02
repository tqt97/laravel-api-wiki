---
id: catalog-04-content-presentation-views-blade-and-components-pushonce
title: @pushOnce
summary: "Tra cứu @pushOnce: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/views-blade-and-components.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, pushonce]
related: [catalog-04-content-presentation-views-blade-and-components-view-name-data, catalog-04-content-presentation-views-blade-and-components-view-make, catalog-04-content-presentation-views-blade-and-components-view-with-key-value]
updated: 2026-12-02
---
# @pushOnce

## Bản chất

`@pushOnce` là API được tách riêng từ bài **Views, Blade và component APIs**. Context nguồn: **Components, props, slots và attribute bag / Layouts, sections và stacks**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```blade
@pushOnce('scripts')
    <script src="{{ Vite::asset('resources/js/order-chart.js') }}"></script>
@endPushOnce
{{-- Output: block chỉ được push một lần trong render context; vị trí cuối vẫn do @stack quyết định. --}}
```

**Bản chất.** `@once` ngăn một block Blade chạy lặp trong cùng render context; `@pushOnce` kết hợp guard đó với việc ghi vào named stack. Chúng không deduplicate giữa request, tab browser, bundle hoặc process khác nhau.

**Khi dùng.** Dùng cho script/style hoặc markup cần đăng ký một lần khi component xuất hiện nhiều lần. Với asset dependency có thứ tự phức tạp, dùng Vite entry/bundle rõ ràng thay vì dựa vào thứ tự incidental của stack.

> [!NOTE]
> Khi kiểm tra, render một component một lần và nhiều lần đều tạo đúng số script mong muốn, nhưng layout vẫn phải có `@stack` tương ứng. Guard này không thay CSP nonce, cache invalidation hoặc đảm bảo script đã load thành công trong browser.

`@pushOnce`/`@once` tránh đăng ký asset/markup lặp trong lần render tree phù hợp; dùng identifier ổn định khi nhiều component push cùng nội dung. Không dựa stack như dependency loader có thứ tự bất kỳ: vị trí `@stack` quyết định HTML output order.

## Khi dùng

Dùng cho script/style hoặc markup cần đăng ký một lần khi component xuất hiện nhiều lần. Với asset dependency có thứ tự phức tạp, dùng Vite entry/bundle rõ ràng thay vì dựa vào thứ tự incidental của stack.

## Khi không dùng

`@pushOnce`/`@once` tránh đăng ký asset/markup lặp trong lần render tree phù hợp; dùng identifier ổn định khi nhiều component push cùng nội dung.

## API liên quan

- [view($name, $data)](./catalog-04-content-presentation-views-blade-and-components-view-name-data)
- [View::make(...)](./catalog-04-content-presentation-views-blade-and-components-view-make)
- [View::with($key, $value)](./catalog-04-content-presentation-views-blade-and-components-view-with-key-value)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/views-blade-and-components.md`.
- Bài nguồn: **Views, Blade và component APIs**; context: **Components, props, slots và attribute bag / Layouts, sections và stacks**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
