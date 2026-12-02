---
id: catalog-08-core-runtime-apis-container-providers-and-resolution-container-call
title: Container::call()
summary: "Tra cứu Container::call(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/container-providers-and-resolution.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, container-call]
related: [catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-singleton]
updated: 2026-12-02
---
# Container::call()

## Bản chất

`Container::call()` là API được tách riêng từ bài **Service Container, Service Providers và dependency resolution**. Context nguồn: **Contextual binding và service registry / Resolve và invoke**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$result = app()->call(
    [$service, 'run'],
    ['batchId' => $batchId],
);
$container = app();
$formatted = $container->call(
    fn (?Carbon $date = null, string $format = 'c') => $date?->format($format),
    ['format' => 'Y-m-d'],
);
// Output: facade và container contract dùng cùng invocation semantics; Carbon chưa bind nên `$formatted` là null theo default.
```

**Bản chất.** `app()->call()` là shorthand qua application container; `Container::call()` là contract-level API cho cùng cơ chế invoke callable và inject parameter chưa được override. Callable chạy ngay; không queue, retry hay transaction hóa method. Laravel 13 tôn trọng default `null` của class-typed nullable parameter khi dependency optional và chưa bind.

**Khi dùng.** Dùng ở integration adapter, command/method injection hoặc callback framework cần dependency injection. Chọn `Container::call()` khi code nhận container abstraction; application code đơn giản thường rõ hơn với constructor/method injection trực tiếp.

> [!IMPORTANT]
> `call()` không phải `make()`: một cái invoke callable, một cái resolve object. Test named argument, nullable/default parameter và exception từ callable; nếu dependency optional thì giữ default rõ ràng, còn dependency bắt buộc phải bind hoặc fail rõ.

## Khi dùng

Dùng ở integration adapter, command/method injection hoặc callback framework cần dependency injection. Chọn `Container::call()` khi code nhận container abstraction; application code đơn giản thường rõ hơn với constructor/method injection trực tiếp.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [app(Concrete::class)](./catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class)
- [bind(Abstract::class, Concrete::class)](./catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class)
- [singleton()](./catalog-08-core-runtime-apis-container-providers-and-resolution-singleton)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/08-core-runtime-apis/container-providers-and-resolution.md`.
- Bài nguồn: **Service Container, Service Providers và dependency resolution**; context: **Contextual binding và service registry / Resolve và invoke**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
