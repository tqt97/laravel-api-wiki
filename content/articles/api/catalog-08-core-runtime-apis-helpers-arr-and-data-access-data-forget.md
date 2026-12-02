---
id: catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-forget
title: data_forget()
summary: "Tra cứu data_forget(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, data-forget]
related: [catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill]
updated: 2026-12-02
---
# data_forget()

## Bản chất

`data_forget()` là API được tách riêng từ bài **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**. Context nguồn: **Bảng tổng quan API / Đọc và sửa dữ liệu lồng nhau**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$payload = ['profile' => ['name' => 'Linh', 'internal_note' => 'secret']];
data_forget($payload, 'profile.internal_note');
// Output: internal_note bị xóa khỏi payload đã mutate.
```

**Bản chất.** `data_forget()` xóa dot path khỏi array/object, có thể xóa nhiều node với wildcard.

**Khi dùng.** Dùng để làm sạch cấu trúc tạm trước serialization; output public vẫn nên dùng resource/allowlist riêng.

> [!WARNING]
> Với wildcard, assert số node bị xóa và kiểm tra target không còn key nhạy cảm trước serialization. Xóa field không thay authorization hoặc schema allowlist; path không tồn tại cũng phải có outcome được caller chấp nhận.

## Khi dùng

Dùng để làm sạch cấu trúc tạm trước serialization; output public vẫn nên dùng resource/allowlist riêng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [data_get()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get)
- [data_set()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set)
- [data_fill()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md`.
- Bài nguồn: **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**; context: **Bảng tổng quan API / Đọc và sửa dữ liệu lồng nhau**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
