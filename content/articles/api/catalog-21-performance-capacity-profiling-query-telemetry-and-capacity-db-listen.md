---
id: catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-listen
title: DB::listen()
summary: "Tra cứu DB::listen(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Performance & Capacity
language: PHP
source: Laravel Framework 13.x / api-catalog/21-performance-capacity/profiling-query-telemetry-and-capacity.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, performance-capacity, db-listen]
related: [catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-whenqueryingforlongerthan, catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-benchmark-value, catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-benchmark-dd]
updated: 2026-12-02
---
# DB::listen()

## Bản chất

`DB::listen()` là API được tách riêng từ bài **Profiling, query telemetry và capacity**. Context nguồn: **Chọn evidence theo hypothesis / Query instrumentation**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::listen(function (QueryExecuted $query): void {
    if ($query->time < 100) {
        return;
    }

    logger()->info('slow_query_candidate', [
        'connection' => $query->connectionName,
        'time_ms' => $query->time,
        'sql_hash' => hash('sha256', $query->sql),
    ]);
});

// Output: mỗi query vượt 100ms tạo một event đã giảm rủi ro lộ SQL/bindings.
```

**Bản chất.** `DB::listen()` nhận `QueryExecuted` sau khi query chạy trên connection. Nó cho detail theo query: connection, SQL template, bindings và elapsed time nếu code chủ động xử lý.

**Khi dùng.** Dùng để tìm N+1, query outlier, connection nhầm hoặc request query budget. Đăng ký một lần ở provider/boot path, sample hoặc filter trước khi export; ghép `sql_hash` với route/trace ID để group query shape.

**Không nên dùng.** Không log raw bindings production mặc định và không coi `time` của một query là total request latency.

> [!WARNING]
> Khi kiểm tra, cùng một request phải nối được query event với route/trace ID nhưng không làm lộ binding nhạy cảm; đo query count và listener overhead trước/sau khi bật instrumentation.

## Khi dùng

Dùng để tìm N+1, query outlier, connection nhầm hoặc request query budget. Đăng ký một lần ở provider/boot path, sample hoặc filter trước khi export; ghép `sql_hash` với route/trace ID để group query shape.

## Khi không dùng

**Không nên dùng.** Không log raw bindings production mặc định và không coi `time` của một query là total request latency.

## API liên quan

- [DB::whenQueryingForLongerThan()](./catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-whenqueryingforlongerthan)
- [Benchmark::value()](./catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-benchmark-value)
- [Benchmark::dd()](./catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-benchmark-dd)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/21-performance-capacity/profiling-query-telemetry-and-capacity.md`.
- Bài nguồn: **Profiling, query telemetry và capacity**; context: **Chọn evidence theo hypothesis / Query instrumentation**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
