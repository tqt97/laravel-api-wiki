---
id: catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-benchmark-value
title: Benchmark::value()
summary: "Tra cứu Benchmark::value(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Performance & Capacity
language: PHP
source: Laravel Framework 13.x / api-catalog/21-performance-capacity/profiling-query-telemetry-and-capacity.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, performance-capacity, benchmark-value]
related: [catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-listen, catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-whenqueryingforlongerthan, catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-benchmark-dd]
updated: 2026-12-02
---
# Benchmark::value()

## Bản chất

`Benchmark::value()` là API được tách riêng từ bài **Profiling, query telemetry và capacity**. Context nguồn: **Query instrumentation / Micro benchmark**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
[$value, $milliseconds] = Benchmark::value(
    fn () => User::query()->where('active', true)->count(),
    iterations: 5,
);

// Output: $value là kết quả callback; $milliseconds là measurement trong cùng process.
```

**Bản chất.** `Benchmark::value()` chạy callback và trả value cùng thời lượng đo. `iterations` giúp giảm nhiễu trong micro comparison nhưng không tạo concurrency, production cache state hoặc realistic I/O.

**Khi dùng.** Dùng để so sánh hai implementation trên cùng fixture, warm-up và process assumptions. Ghi driver, dataset, cache state và query count; xác nhận lại bằng load test/production telemetry trước khi kết luận.

> [!WARNING]
> Khi kiểm tra, benchmark phải chạy cùng số iteration, fixture, cache state và connection; không dùng một callback mutation hoặc một process warm duy nhất để suy ra p95 production.

## Khi dùng

Dùng để so sánh hai implementation trên cùng fixture, warm-up và process assumptions. Ghi driver, dataset, cache state và query count; xác nhận lại bằng load test/production telemetry trước khi kết luận.

## Khi không dùng

> [!WARNING] > Khi kiểm tra, benchmark phải chạy cùng số iteration, fixture, cache state và connection; không dùng một callback mutation hoặc một process warm duy nhất để suy ra p95 production.

## API liên quan

- [DB::listen()](./catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-listen)
- [DB::whenQueryingForLongerThan()](./catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-whenqueryingforlongerthan)
- [Benchmark::dd()](./catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-benchmark-dd)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/21-performance-capacity/profiling-query-telemetry-and-capacity.md`.
- Bài nguồn: **Profiling, query telemetry và capacity**; context: **Query instrumentation / Micro benchmark**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
