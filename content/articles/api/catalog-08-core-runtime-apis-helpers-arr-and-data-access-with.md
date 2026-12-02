---
id: catalog-08-core-runtime-apis-helpers-arr-and-data-access-with
title: with()
summary: "Tra cứu with(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, with]
related: [catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill]
updated: 2026-12-02
---
# with()

## Bản chất

`with()` là API được tách riêng từ bài **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**. Context nguồn: **Presence và fallback / Fluent flow và memoization**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$invoice = new Invoice($data);
$same = tap($invoice, fn (Invoice $value) => $value->save());
$label = with($invoice, fn (Invoice $value) => $value->number);
// Output: same là invoice; label là callback result.
```

**Bản chất.** `tap()` bỏ qua callback return và trả receiver; `with()` trả callback result hoặc value gốc nếu không có callback.

**Khi dùng.** Chọn `tap()` cho side effect ngắn giữ receiver, `with()` cho expression biến đổi value.

> [!NOTE]
> Nhầm hai return semantics làm chain trả sai kiểu. Cả hai không phải transaction hoặc authorization boundary.

## Khi dùng

Chọn `tap()` cho side effect ngắn giữ receiver, `with()` cho expression biến đổi value.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
