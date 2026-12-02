---
id: catalog-08-core-runtime-apis-helpers-arr-and-data-access-defer
title: defer()
summary: "Tra cứu defer(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, defer]
related: [catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill]
updated: 2026-12-02
---
# defer()

## Bản chất

`defer()` là API được tách riêng từ bài **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**. Context nguồn: **Fluent flow và memoization / Timing, delay và deferred work**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
defer(fn () => Log::info('order.created', ['order_id' => $order->id]));
return response()->json($order, 201);
// Output: response trả trước; closure chạy sau theo lifecycle nếu process hoàn tất.
```

**Bản chất.** `defer()` chạy việc phụ sau response/command/job theo policy; `always()` thay đổi việc chạy khi execution thất bại.

**Khi dùng.** Dùng cho log/telemetry nhẹ có thể mất.

> [!WARNING]
> Không có durable delivery, retry, backpressure hoặc guarantee sống sót khi process bị kill. Email/payment/sync bắt buộc cần queue/outbox.

## Khi dùng

Dùng cho log/telemetry nhẹ có thể mất.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [data_get()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get)
- [data_set()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set)
- [data_fill()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md`.
- Bài nguồn: **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**; context: **Fluent flow và memoization / Timing, delay và deferred work**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
