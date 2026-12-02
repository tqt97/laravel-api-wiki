---
id: catalog-08-core-runtime-apis-helpers-arr-and-data-access-once
title: once()
summary: "Tra cứu once(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, once]
related: [catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill]
updated: 2026-12-02
---
# once()

## Bản chất

`once()` là API được tách riêng từ bài **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**. Context nguồn: **Presence và fallback / Fluent flow và memoization**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
function requestToken(): string
{
    return once(fn () => createExpensiveToken());
}

$token = requestToken();
$again = requestToken();
// Output: cùng một token trong execution scope vì callback nằm tại cùng call site; không phải cache giữa request.
```

**Bản chất.** `once()` memoize callback result trong execution scope; không có TTL, invalidation hay distributed lock.

**Khi dùng.** Dùng cho computation lặp trong cùng request/job.

> [!WARNING]
> Không dùng cho dữ liệu cần invalidate, chia sẻ giữa worker hoặc side effect phải chạy một lần toàn hệ thống.

## Khi dùng

Dùng cho computation lặp trong cùng request/job.

## Khi không dùng

> [!WARNING] > Không dùng cho dữ liệu cần invalidate, chia sẻ giữa worker hoặc side effect phải chạy một lần toàn hệ thống.

## API liên quan

- [data_get()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get)
- [data_set()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set)
- [data_fill()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md`.
- Bài nguồn: **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**; context: **Presence và fallback / Fluent flow và memoization**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
