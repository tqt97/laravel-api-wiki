---
id: catalog-08-core-runtime-apis-helpers-arr-and-data-access-pipeline
title: Pipeline
summary: "Tra cứu Pipeline: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, pipeline]
related: [catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill]
updated: 2026-12-02
---
# Pipeline

## Bản chất

`Pipeline` là API được tách riêng từ bài **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**. Context nguồn: **Timing, delay và deferred work / Pipeline, benchmark và URI**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$result = Pipeline::send($command)
    ->withinTransaction()
    ->through([NormalizeOrder::class, ReserveInventory::class, CreateOrder::class])
    ->thenReturn();
// Output: command đi qua pipe theo thứ tự; thenReturn() trả payload cuối.
```

**Bản chất.** Pipe nhận payload và `$next`, có thể gọi tiếp hoặc short-circuit. `withinTransaction()` chỉ bao phủ DB transaction, không rollback email/file/external I/O.

**Khi dùng.** Dùng khi thứ tự bước và trách nhiệm từng pipe là contract tái sử dụng.

> [!IMPORTANT]
> Side effect ngoài DB phải sau commit hoặc qua outbox. Test pipe throw, short-circuit, rollback và payload shape giữa các bước.

## Khi dùng

Dùng khi thứ tự bước và trách nhiệm từng pipe là contract tái sử dụng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
