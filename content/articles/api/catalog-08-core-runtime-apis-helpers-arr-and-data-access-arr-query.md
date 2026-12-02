---
id: catalog-08-core-runtime-apis-helpers-arr-and-data-access-arr-query
title: Arr::query()
summary: "Tra cứu Arr::query(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, arr-query]
related: [catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill]
updated: 2026-12-02
---
# Arr::query()

## Bản chất

`Arr::query()` là API được tách riêng từ bài **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**. Context nguồn: **Đọc và sửa dữ liệu lồng nhau / Arr cho array shape**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$query = Arr::query(['filter' => ['state' => 'open'], 'page' => 2]);
$ids = Arr::wrap('42');
// Output: query là query-encoded string; ids là ['42'].
```

**Bản chất.** `Arr::query()` serialize array thành query string; `wrap()` chuẩn hóa scalar thành array và giữ array hiện có.

**Khi dùng.** Dùng cho URL nội bộ hoặc tham số nhận một/nhiều giá trị.

> [!WARNING]
> Không dùng `Arr::query()` làm canonical signer nếu chưa quy định thứ tự/encoding. `wrap(null)` thành `[]`, có thể khác contract null.

## Khi dùng

Dùng cho URL nội bộ hoặc tham số nhận một/nhiều giá trị.

## Khi không dùng

> [!WARNING] > Không dùng `Arr::query()` làm canonical signer nếu chưa quy định thứ tự/encoding.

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
