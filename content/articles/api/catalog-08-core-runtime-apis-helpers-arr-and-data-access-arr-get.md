---
id: catalog-08-core-runtime-apis-helpers-arr-and-data-access-arr-get
title: Arr::get()
summary: "Tra cứu Arr::get(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, arr-get]
related: [catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill]
updated: 2026-12-02
---
# Arr::get()

## Bản chất

`Arr::get()` là API được tách riêng từ bài **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**. Context nguồn: **Đọc và sửa dữ liệu lồng nhau / Arr cho array shape**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$filters = ['pagination' => ['limit' => null]];
$limit = Arr::get($filters, 'pagination.limit', 50);
$present = Arr::has($filters, 'pagination.limit');
// Output: limit = null; present = true, vì path tồn tại dù value null.
```

**Bản chất.** `Arr::get()` đọc dot path và default khi thiếu; `Arr::has()` kiểm tra presence. `isset()` không tương đương vì coi null là missing.

**Khi dùng.** Dùng với array config/validated payload; chọn `data_get()` cho object/wildcard.

> [!NOTE]
> Test missing, present-null, empty string và zero riêng biệt; default không phải validation rule.

## Khi dùng

Dùng với array config/validated payload; chọn `data_get()` cho object/wildcard.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [data_get()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get)
- [data_set()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set)
- [data_fill()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md`.
- Bài nguồn: **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**; context: **Đọc và sửa dữ liệu lồng nhau / Arr cho array shape**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
