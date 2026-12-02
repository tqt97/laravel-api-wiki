---
id: catalog-08-core-runtime-apis-helpers-arr-and-data-access-filled
title: filled()
summary: "Tra cứu filled(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, filled]
related: [catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill]
updated: 2026-12-02
---
# filled()

## Bản chất

`filled()` là API được tách riêng từ bài **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**. Context nguồn: **Arr cho array shape / Presence và fallback**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$values = [null, '', '  ', [], 0, false, '0'];
$blank = array_map('blank', $values);
$filledZero = filled(0);
// Output: blank true cho empty/whitespace/[]; 0, false và '0' không blank; filled(0) = true.
```

**Bản chất.** Hai helper dùng Laravel semantic empty/non-empty, không đồng nhất PHP truthiness. Chúng không nói field có được gửi, đúng type hay hợp lệ nghiệp vụ.

**Khi dùng.** Dùng cho display fallback hoặc guard sau validation; dùng `has`/`present` khi presence là invariant.

> [!WARNING]
> Không dùng để quyết định tiền, số lượng hoặc boolean nếu 0/false hợp lệ. Validator vẫn phải chứa `required`, `present`, `nullable`, `integer` và range rules.

## Khi dùng

Dùng cho display fallback hoặc guard sau validation; dùng `has`/`present` khi presence là invariant.

## Khi không dùng

> [!WARNING] > Không dùng để quyết định tiền, số lượng hoặc boolean nếu 0/false hợp lệ.

## API liên quan

- [data_get()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get)
- [data_set()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set)
- [data_fill()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md`.
- Bài nguồn: **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**; context: **Arr cho array shape / Presence và fallback**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
