---
id: catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-p95-p99
title: p95/p99
summary: "Tra cứu p95/p99: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Performance & Capacity
language: PHP
source: Laravel Framework 13.x / api-catalog/21-performance-capacity/profiling-query-telemetry-and-capacity.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, performance-capacity, p95-p99]
related: [catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-listen, catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-whenqueryingforlongerthan, catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-benchmark-value]
updated: 2026-12-02
---
# p95/p99

## Bản chất

`p95/p99` là API được tách riêng từ bài **Profiling, query telemetry và capacity**. Context nguồn: **Queue và worker capacity / Đọc evidence và ra quyết định**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```text
concurrency ≈ throughput × latency

Ví dụ: 40 requests/s × 0.25 s ≈ 10 concurrent requests
# Output: nếu latency p95 tăng, cùng throughput sẽ cần nhiều concurrency/capacity hơn.
```

Không lấy average làm SLO khi tail latency quan trọng. Capacity model cần arrival rate theo peak, p95/p99 service time, concurrency limit, DB connection pool, worker count, CPU/memory headroom và retry amplification.

> [!WARNING]
> Công thức chỉ là xấp xỉ steady-state. Khi queueing, burst, retry hoặc downstream saturation xuất hiện, cần load test theo workload mix thay vì ngoại suy từ average latency.

**Bản chất.** p95/p99 mô tả tail latency; Little’s Law liên hệ throughput, latency và số request đang in-flight trong trạng thái ổn định.

**Khi dùng.** Dùng để lập capacity hypothesis và phát hiện headroom giảm, nhưng phải tách theo endpoint/workload class và kiểm tra arrival burst, retry amplification, pool limit và saturation.

## Khi dùng

Dùng để lập capacity hypothesis và phát hiện headroom giảm, nhưng phải tách theo endpoint/workload class và kiểm tra arrival burst, retry amplification, pool limit và saturation.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [DB::listen()](./catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-listen)
- [DB::whenQueryingForLongerThan()](./catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-whenqueryingforlongerthan)
- [Benchmark::value()](./catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-benchmark-value)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/21-performance-capacity/profiling-query-telemetry-and-capacity.md`.
- Bài nguồn: **Profiling, query telemetry và capacity**; context: **Queue và worker capacity / Đọc evidence và ra quyết định**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
