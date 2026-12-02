---
id: catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-benchmark-dd
title: Benchmark::dd()
summary: "Tra cứu Benchmark::dd(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Performance & Capacity
language: PHP
source: Laravel Framework 13.x / api-catalog/21-performance-capacity/profiling-query-telemetry-and-capacity.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, performance-capacity, benchmark-dd]
related: [catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-listen, catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-whenqueryingforlongerthan, catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-benchmark-value]
updated: 2026-12-02
---
# Benchmark::dd()

## Bản chất

`Benchmark::dd()` là API được tách riêng từ bài **Profiling, query telemetry và capacity**. Context nguồn: **Query instrumentation / Micro benchmark**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Benchmark::dd([
    'eager' => fn () => Post::with('author')->limit(100)->get(),
    'lazy' => fn () => Post::limit(100)->get(),
]);

// Output: in measurement của từng callback rồi dừng execution để điều tra thủ công.
```

**Bản chất.** `dd()` là diagnostic convenience: đo và dump kết quả, sau đó kết thúc flow. Nó phù hợp local/CLI, không phải instrumentation bền vững.

**Khi dùng.** Dùng khi cần trả lời nhanh một comparison trong dev. Không để trong request production, không benchmark callback có mutation, và không suy ra p95 từ một lần `dd()`.

> [!IMPORTANT]
> Khi kiểm tra, command/request chứa `dd()` phải dừng đúng tại diagnostic point và không commit business side effect phía sau; CI/production path không được chứa call này.

## Khi dùng

Dùng khi cần trả lời nhanh một comparison trong dev. Không để trong request production, không benchmark callback có mutation, và không suy ra p95 từ một lần `dd()`.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [DB::listen()](./catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-listen)
- [DB::whenQueryingForLongerThan()](./catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-db-whenqueryingforlongerthan)
- [Benchmark::value()](./catalog-21-performance-capacity-profiling-query-telemetry-and-capacity-benchmark-value)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/21-performance-capacity/profiling-query-telemetry-and-capacity.md`.
- Bài nguồn: **Profiling, query telemetry và capacity**; context: **Query instrumentation / Micro benchmark**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
