---
id: catalog-08-core-runtime-apis-helpers-arr-and-data-access-arr-except
title: Arr::except()
summary: "Tra cứu Arr::except(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, arr-except]
related: [catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill]
updated: 2026-12-02
---
# Arr::except()

## Bản chất

`Arr::except()` là API được tách riêng từ bài **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**. Context nguồn: **Đọc và sửa dữ liệu lồng nhau / Arr cho array shape**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$input = ['state' => 'open', 'role' => 'admin', 'debug' => true];
$safe = Arr::only($input, ['state']);
$remaining = $input;
$state = Arr::pull($remaining, 'state', 'all');
// Output: only giữ state; pull trả state và xóa state khỏi remaining.
```

**Bản chất.** `only()` là allowlist, `except()` là blocklist, `pull()` là đọc rồi xóa key khỏi array gốc. `only/except` tạo array mới; `pull` mutate.

**Khi dùng.** Ưu tiên `only()` tại security boundary. Dùng `pull()` khi parser cần tách option trước khi truyền phần còn lại.

> [!WARNING]
> `except()` dễ quên field nhạy cảm mới; không đưa kết quả blocklist thẳng vào mass assignment. Copy array trước khi pull nếu caller khác còn cần payload.

## Khi dùng

Ưu tiên `only()` tại security boundary. Dùng `pull()` khi parser cần tách option trước khi truyền phần còn lại.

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
