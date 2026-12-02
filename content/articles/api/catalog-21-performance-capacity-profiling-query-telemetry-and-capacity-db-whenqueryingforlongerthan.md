---
id: catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-whenqueryingforlongerthan
title: DB::whenQueryingForLongerThan()
summary: "Tra cứu DB::whenQueryingForLongerThan(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Performance & Capacity
language: PHP
source: Laravel Framework 13.x / api-catalog/21-performance-capacity/profiling-query-telemetry-and-capacity.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, performance-capacity, db-whenqueryingforlongerthan]
related: [catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-listen, catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-benchmark-value, catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-benchmark-dd]
updated: 2026-12-02
---
# DB::whenQueryingForLongerThan()

## Bản chất

`DB::whenQueryingForLongerThan()` là API được tách riêng từ bài **Profiling, query telemetry và capacity**. Context nguồn: **Chọn evidence theo hypothesis / Query instrumentation**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::whenQueryingForLongerThan(
    500,
    function (Connection $connection, QueryExecuted $event): void {
        logger()->warning('db_budget_exceeded', [
            'connection' => $connection->getName(),
            'last_query_ms' => $event->time,
        ]);
    },
);

// Output: callback phát signal khi tổng thời gian query của request vượt 500ms.
```

**Bản chất.** API theo dõi cumulative query time trong lifecycle request/command và gọi callback khi vượt threshold. Event cuối cùng là evidence của điểm vượt ngưỡng, không phải toàn bộ nguyên nhân.

**Khi dùng.** Dùng làm guardrail/budget alert theo route hoặc job class. Để root-cause, ghép với query listener, trace, EXPLAIN, lock wait và cardinality; threshold phải tính theo latency SLO.

> [!IMPORTANT]
> Cumulative DB time không bằng wall-clock latency nếu query chạy song song hoặc request còn chờ network/queue/render.

> [!NOTE]
> Khi kiểm tra, request có nhiều query nhỏ vượt cumulative budget phải trigger callback dù không query đơn lẻ nào vượt threshold; callback không được bị hiểu là root-cause query duy nhất.

## Khi dùng

Dùng làm guardrail/budget alert theo route hoặc job class. Để root-cause, ghép với query listener, trace, EXPLAIN, lock wait và cardinality; threshold phải tính theo latency SLO.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [DB::listen()](./catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-listen)
- [Benchmark::value()](./catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-benchmark-value)
- [Benchmark::dd()](./catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-benchmark-dd)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/21-performance-capacity/profiling-query-telemetry-and-capacity.md`.
- Bài nguồn: **Profiling, query telemetry và capacity**; context: **Chọn evidence theo hypothesis / Query instrumentation**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
