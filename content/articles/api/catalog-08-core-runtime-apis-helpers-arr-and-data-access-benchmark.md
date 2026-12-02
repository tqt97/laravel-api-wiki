---
id: catalog-08-core-runtime-apis-helpers-arr-and-data-access-benchmark
title: Benchmark
summary: "Tra cứu Benchmark: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, benchmark]
related: [catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill]
updated: 2026-12-02
---
# Benchmark

## Bản chất

`Benchmark` là API được tách riêng từ bài **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**. Context nguồn: **Timing, delay và deferred work / Pipeline, benchmark và URI**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
[$count, $milliseconds] = Benchmark::value(fn () => User::query()->count());
// Output: value callback và thời lượng đo trong cùng process.
```

**Bản chất.** `Benchmark::value()` đo nhanh callback; `dd()` tiện so sánh nhưng không phải profiler/load test.

**Khi dùng.** Dùng để định hướng trước khi profiling chính thức.

> [!NOTE]
> Warm cache, data size, JIT, I/O và thứ tự chạy làm lệch kết quả. Dùng nhiều iteration và xác nhận bằng metrics/EXPLAIN.

## Khi dùng

Dùng để định hướng trước khi profiling chính thức.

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
