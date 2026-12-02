---
id: catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get
title: data_get()
summary: "Tra cứu data_get(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, data-get]
related: [catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-forget]
updated: 2026-12-02
---
# data_get()

## Bản chất

`data_get()` là API được tách riêng từ bài **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**. Context nguồn: **Bảng tổng quan API / Đọc và sửa dữ liệu lồng nhau**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$payload = ['items' => [['sku' => 'A-10'], ['sku' => 'B-20']]];
$first = data_get($payload, 'items.{first}.sku');
$skus = data_get($payload, 'items.*.sku', []);
// Output: $first = 'A-10'; $skus = ['A-10', 'B-20'].
```

**Bản chất.** `data_get($target, $key, $default)` đọc dot path trên array/object, hỗ trợ wildcard và `{first}`/`{last}`. Default chỉ dành cho path không resolve; value hiện hữu là `null` vẫn có thể trả `null`.

**Khi dùng.** Dùng cho DTO/API payload hoặc object graph. Chọn `Arr::get()` khi target chắc chắn là array và muốn contract hẹp hơn.

> [!WARNING]
> Wildcard có thể trả nested array thay vì scalar. Validate shape trước khi đưa vào domain; path đến từ user phải qua allowlist để tránh field exfiltration.

## Khi dùng

Dùng cho DTO/API payload hoặc object graph. Chọn `Arr::get()` khi target chắc chắn là array và muốn contract hẹp hơn.

## Khi không dùng

Validate shape trước khi đưa vào domain; path đến từ user phải qua allowlist để tránh field exfiltration.

## API liên quan

- [data_set()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set)
- [data_fill()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill)
- [data_forget()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-forget)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md`.
- Bài nguồn: **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**; context: **Bảng tổng quan API / Đọc và sửa dữ liệu lồng nhau**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
