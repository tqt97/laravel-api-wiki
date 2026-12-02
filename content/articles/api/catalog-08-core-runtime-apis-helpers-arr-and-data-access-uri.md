---
id: catalog-08-core-runtime-apis-helpers-arr-and-data-access-uri
title: Uri
summary: "Tra cứu Uri: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, uri]
related: [catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill]
updated: 2026-12-02
---
# Uri

## Bản chất

`Uri` là API được tách riêng từ bài **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**. Context nguồn: **Timing, delay và deferred work / Pipeline, benchmark và URI**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$next = Uri::route('orders.index', ['status' => 'open'])
    ->withQueryIfMissing(['page' => 1])
    ->withoutQuery(['debug']);
// Output: URI giữ status=open, thêm page nếu thiếu và loại debug.
```

**Bản chất.** URI fluent phân biệt merge, add-if-missing, replace và remove query; route name giúp tránh nối URL nội bộ thủ công.

**Khi dùng.** Dùng cho URL nội bộ/signed route transformation.

> [!WARNING]
> Parser không phải redirect allowlist hoặc SSRF defense. External URI cần validate scheme/host/port/IP, redirect chain và network egress.

## Khi dùng

Dùng cho URL nội bộ/signed route transformation.

## Khi không dùng

``` **Bản chất.** URI fluent phân biệt merge, add-if-missing, replace và remove query; route name giúp tránh nối URL nội bộ thủ công.

## API liên quan

- [data_get()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get)
- [data_set()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set)
- [data_fill()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md`.
- Bài nguồn: **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**; context: **Timing, delay và deferred work / Pipeline, benchmark và URI**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
