---
id: catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill
title: data_fill()
summary: "Tra cứu data_fill(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, data-fill]
related: [catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-forget]
updated: 2026-12-02
---
# data_fill()

## Bản chất

`data_fill()` là API được tách riêng từ bài **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**. Context nguồn: **Bảng tổng quan API / Đọc và sửa dữ liệu lồng nhau**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$payload = ['profile' => ['locale' => null]];
data_set($payload, 'profile.timezone', 'Asia/Ho_Chi_Minh');
data_fill($payload, 'profile.locale', 'vi');
// Output: timezone được thêm; locale vẫn null vì data_fill không overwrite path đã có.
```

**Bản chất.** `data_set()` ghi path và có thể overwrite; `data_fill()` chỉ ghi khi path chưa tồn tại. Cả hai mutate target và hỗ trợ wildcard.

**Khi dùng.** Dùng để chuẩn hóa cấu trúc nội bộ sau validation hoặc tạo fixture; không đưa field server-side vừa set thẳng vào mass assignment.

> [!NOTE]
> Test path đã tồn tại, path null và wildcard không match. Quyết định “key có null” là đã có hay chưa phải là business contract.

## Khi dùng

Dùng để chuẩn hóa cấu trúc nội bộ sau validation hoặc tạo fixture; không đưa field server-side vừa set thẳng vào mass assignment.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [data_get()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get)
- [data_set()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set)
- [data_forget()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-forget)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md`.
- Bài nguồn: **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**; context: **Bảng tổng quan API / Đọc và sửa dữ liệu lồng nhau**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
