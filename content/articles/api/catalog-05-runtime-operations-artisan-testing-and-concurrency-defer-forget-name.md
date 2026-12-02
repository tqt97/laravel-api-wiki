---
id: catalog-05-runtime-operations-artisan-testing-and-concurrency-defer-forget-name
title: defer()->forget($name)
summary: "Tra cứu defer()->forget($name): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, defer-forget-name]
related: [catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call, catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue, catalog-05-runtime-operations-artisan-testing-and-concurrency-argument]
updated: 2026-12-02
---
# defer()->forget($name)

## Bản chất

`defer()->forget($name)` là API được tách riêng từ bài **Artisan, kiểm thử và Concurrency API**. Context nguồn: **`Concurrency::run()` và deferred work / `defer()` và response lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
defer(fn () => Metrics::record($requestId), 'recordMetrics');

if ($request->boolean('skip_metrics')) {
    defer()->forget('recordMetrics');
}

defer(fn () => releaseTemporaryLease($leaseId))->always();
// Output: callback có tên `recordMetrics` có thể bị hủy trước lifecycle; callback lease không có tên vẫn được giữ.
```

**Bản chất.** Laravel `defer()` chạy sau khi response HTTP, Artisan command hoặc queued job hoàn tất thành công. Theo mặc định callback **không chạy** nếu HTTP response là 4xx/5xx hoặc command/job thất bại.

**Khi dùng.** Dùng tên callback ổn định khi có nhánh điều kiện cần hủy cleanup/telemetry trước khi response kết thúc.

> [!NOTE]
> Khi kiểm tra, callback đúng tên không chạy sau `forget()`; gọi sai tên không hủy callback khác và không tạo persistence.

`defer()` giảm latency khi công việc không ảnh hưởng response, nhưng vẫn chạy trong lifecycle hiện tại. Process crash/deploy/termination có thể làm callback chưa chạy; `always()` chỉ thay điều kiện success, không thêm durability. Dùng cho best-effort telemetry/cleanup; dùng queue/outbox cho email, payment, webhook và business notification cần retry/recovery.

Trong test, `$this->withoutDefer()` khiến deferred callback chạy ngay để test quan sát được side effect; dùng nó có chủ đích vì nó đổi timing so với production. Khi Swoole extension có global `defer()` trùng tên, import rõ `use function Illuminate\Support\defer;` để gọi helper Laravel.

Phân biệt:

| Cơ chế | Khi thực thi | Bền vững qua process crash? |
| --- | --- | --- |
| Callback thường trong request | Trước response hoàn tất | Không |
| `defer()` / `afterResponse()` | Sau khi response được gửi theo runtime | Không đảm bảo |
| Queue job | Worker nhận sau dispatch | Theo durability cấu hình queue/broker |
| Transactional outbox + publisher | Sau commit, retry được từ DB | Có thể khôi phục nếu triển khai publisher đúng |

## Khi dùng

Dùng tên callback ổn định khi có nhánh điều kiện cần hủy cleanup/telemetry trước khi response kết thúc.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Artisan::call(...)](./catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call)
- [Artisan::queue(...)](./catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue)
- [argument()](./catalog-05-runtime-operations-artisan-testing-and-concurrency-argument)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md`.
- Bài nguồn: **Artisan, kiểm thử và Concurrency API**; context: **`Concurrency::run()` và deferred work / `defer()` và response lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
