---
id: catalog-05-runtime-operations-artisan-testing-and-concurrency-defer
title: defer()
summary: "Tra cứu defer(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, defer]
related: [catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call, catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue, catalog-05-runtime-operations-artisan-testing-and-concurrency-argument]
updated: 2026-12-02
---
# defer()

## Bản chất

`defer()` là API được tách riêng từ bài **Artisan, kiểm thử và Concurrency API**. Context nguồn: **`Concurrency::run()` và deferred work / `defer()` và response lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
defer(fn () => Metrics::record($requestId), 'recordMetrics');

if ($request->boolean('skip_metrics')) {
    defer()->forget('recordMetrics');
}

defer(fn () => releaseTemporaryLease($leaseId))->always();
// Output: callback có tên bị hủy nếu `skip_metrics`; cleanup lease vẫn chạy khi completion fail.
```

**Bản chất.** `->always()` đổi completion policy của deferred callback: callback vẫn được flush khi lifecycle kết thúc bằng response lỗi hoặc exception, nhưng vẫn phụ thuộc process còn sống tới thời điểm flush.

**Khi dùng.** Dùng cho telemetry/cleanup best-effort không được phép quyết định business response. Dùng queue hoặc outbox cho payment, webhook, email và side effect cần retry.

> [!NOTE]
> Khi kiểm tra, callback thường chỉ chạy sau completion thành công, còn callback `always()` chạy cả khi response/command/job fail; process crash vẫn có thể làm mất cả hai.

## Khi dùng

Dùng cho telemetry/cleanup best-effort không được phép quyết định business response. Dùng queue hoặc outbox cho payment, webhook, email và side effect cần retry.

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
