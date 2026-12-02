---
id: catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-horizon-snapshot
title: horizon:snapshot
summary: "Tra cứu horizon:snapshot: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Performance & Capacity
language: PHP
source: Laravel Framework 13.x / api-catalog/21-performance-capacity/profiling-query-telemetry-and-capacity.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, performance-capacity, horizon-snapshot]
related: [catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-listen, catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-whenqueryingforlongerthan, catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-benchmark-value]
updated: 2026-12-02
---
# horizon:snapshot

## Bản chất

`horizon:snapshot` là API được tách riêng từ bài **Profiling, query telemetry và capacity**. Context nguồn: **Micro benchmark / Queue và worker capacity**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```bash
php artisan horizon:snapshot
# Output: tạo snapshot runtime/throughput để Horizon hiển thị xu hướng; cần schedule command định kỳ.
```

**Bản chất.** Snapshot tạo điểm đo cho Horizon metrics, không phải load generator hay capacity guarantee. Nếu không schedule/retention đúng, dashboard thiếu chuỗi thời gian để so sánh.

**Khi dùng.** Chạy theo lịch ổn định, theo dõi throughput, runtime, wait time, failed jobs và worker balance. Đối chiếu với Redis latency, DB time và downstream latency trước khi tăng worker mù.

> [!NOTE]
> Khi kiểm tra, snapshot chỉ có giá trị xu hướng khi interval, retention và worker labels ổn định; một snapshot đơn lẻ không chứng minh capacity hoặc nguyên nhân queue backlog.

## Khi dùng

Chạy theo lịch ổn định, theo dõi throughput, runtime, wait time, failed jobs và worker balance. Đối chiếu với Redis latency, DB time và downstream latency trước khi tăng worker mù.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [DB::listen()](./catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-listen)
- [DB::whenQueryingForLongerThan()](./catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-whenqueryingforlongerthan)
- [Benchmark::value()](./catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-benchmark-value)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/21-performance-capacity/profiling-query-telemetry-and-capacity.md`.
- Bài nguồn: **Profiling, query telemetry và capacity**; context: **Micro benchmark / Queue và worker capacity**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
