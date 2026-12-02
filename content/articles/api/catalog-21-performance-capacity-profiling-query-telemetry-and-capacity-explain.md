---
id: catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-explain
title: EXPLAIN
summary: "Tra cứu EXPLAIN: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Performance & Capacity
language: PHP
source: Laravel Framework 13.x / api-catalog/21-performance-capacity/profiling-query-telemetry-and-capacity.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, performance-capacity, explain]
related: [catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-listen, catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-whenqueryingforlongerthan, catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-benchmark-value]
updated: 2026-12-02
---
# EXPLAIN

## Bản chất

`EXPLAIN` là API được tách riêng từ bài **Profiling, query telemetry và capacity**. Context nguồn: **Queue và worker capacity / Đọc evidence và ra quyết định**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```sql
EXPLAIN
SELECT tenant_id, status, COUNT(*) AS total
FROM orders
WHERE tenant_id = 42 AND created_at >= '2026-01-01'
GROUP BY tenant_id, status;
-- Output: optimizer estimate về access type, candidate key, rows và extra; cần EXPLAIN ANALYZE khi driver hỗ trợ.
```

`EXPLAIN` giúp kiểm tra index selection, rows examined, join order và temporary/filesort. Estimate không thay actual execution; hãy xem lock wait, buffer/cache, data distribution và plan drift trên dữ liệu gần production.

> [!IMPORTANT]
> Khi kiểm tra, lưu query shape, bind distribution, plan và rows examined cùng timestamp. Plan “đẹp” trên fixture nhỏ không đủ nếu cardinality production làm đổi access path hoặc tạo filesort/temporary.

**Bản chất.** `EXPLAIN` mô tả kế hoạch optimizer dự kiến, không phải bằng chứng query đã chạy với latency/lock/memory thực tế.

**Khi dùng.** Dùng để so sánh plan trước/sau index hoặc query rewrite trên driver mục tiêu; kết hợp actual execution, production-like cardinality và lock telemetry trước khi ship.

## Khi dùng

Dùng để so sánh plan trước/sau index hoặc query rewrite trên driver mục tiêu; kết hợp actual execution, production-like cardinality và lock telemetry trước khi ship.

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
