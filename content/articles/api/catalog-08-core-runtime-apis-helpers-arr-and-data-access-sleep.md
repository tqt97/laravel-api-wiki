---
id: catalog-08-core-runtime-apis-helpers-arr-and-data-access-sleep
title: Sleep
summary: "Tra cứu Sleep: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, sleep]
related: [catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill]
updated: 2026-12-02
---
# Sleep

## Bản chất

`Sleep` là API được tách riêng từ bài **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**. Context nguồn: **Fluent flow và memoization / Timing, delay và deferred work**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$attempt = 0;
Sleep::for(100)->milliseconds()
    ->while(fn () => $this->isStillPending(++$attempt));
// Output: polling dừng khi predicate false hoặc policy attempt/deadline kết thúc.
```

**Bản chất.** `Sleep` cung cấp delay/polling nhưng sleep thật block process hiện tại.

**Khi dùng.** Dùng cho backoff có deadline; job dài nên chuyển queue/scheduler.

> [!WARNING]
> `Sleep::fake()` chỉ chứng minh sequence/backoff logic, không chứng minh timing production. Đặt attempt/deadline để tránh busy loop.

## Khi dùng

Dùng cho backoff có deadline; job dài nên chuyển queue/scheduler.

## Khi không dùng

Đặt attempt/deadline để tránh busy loop.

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
