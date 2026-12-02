---
id: catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-queue-monitor
title: queue:monitor
summary: "Tra cứu queue:monitor: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Performance & Capacity
language: PHP
source: Laravel Framework 13.x / api-catalog/21-performance-capacity/profiling-query-telemetry-and-capacity.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, performance-capacity, queue-monitor]
related: [catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-listen, catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-whenqueryingforlongerthan, catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-benchmark-value]
updated: 2026-12-02
---
# queue:monitor

## Bản chất

`queue:monitor` là API được tách riêng từ bài **Profiling, query telemetry và capacity**. Context nguồn: **Micro benchmark / Queue và worker capacity**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```bash
php artisan queue:monitor redis:critical,redis:default --max=100
# Output: Laravel phát signal QueueBusy khi queue vượt ngưỡng; cần listener/alert để biến signal thành hành động.
```

**Bản chất.** `queue:monitor` kiểm tra queue size tại thời điểm scheduler chạy. Nó không đo job age, processing time, failure rate hoặc downstream bottleneck nếu không thu thập thêm telemetry.

**Khi dùng.** Kết hợp queue depth với oldest job age, arrival rate, service rate, worker count, timeout/retry và broker visibility. Ngưỡng phải khác theo queue priority; một queue high có thể làm queue default đói dù tổng depth thấp.

> [!WARNING]
> Khi kiểm tra, queue depth dưới threshold nhưng oldest job age hoặc wait time vẫn tăng phải được xem là saturation; depth một thời điểm không được dùng làm bằng chứng queue khỏe.

## Khi dùng

Kết hợp queue depth với oldest job age, arrival rate, service rate, worker count, timeout/retry và broker visibility. Ngưỡng phải khác theo queue priority; một queue high có thể làm queue default đói dù tổng depth thấp.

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
