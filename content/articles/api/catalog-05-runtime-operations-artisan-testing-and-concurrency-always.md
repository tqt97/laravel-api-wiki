---
id: catalog-05-runtime-operations-artisan-testing-and-concurrency-always
title: ->always()
summary: "Tra cứu ->always(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, always]
related: [catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call, catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue, catalog-05-runtime-operations-artisan-testing-and-concurrency-argument]
updated: 2026-12-02
---
# ->always()

## Bản chất

`->always()` là API được tách riêng từ bài **Artisan, kiểm thử và Concurrency API**. Context nguồn: **`Concurrency::run()` và deferred work / `defer()` và response lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
defer(fn () => Metrics::record($requestId), 'recordMetrics');

if ($request->boolean('skip_metrics')) {
    defer()->forget('recordMetrics');
}

defer(fn () => releaseTemporaryLease($leaseId))->always();
// Output: callback `always()` được đánh dấu chạy cả khi lifecycle kết thúc bằng exception.
```

**Bản chất.** `defer()->forget($name)` hủy callback đã đăng ký bằng đúng tên trong deferred registry; nó chỉ thay đổi callback nào còn được flush trong lifecycle hiện tại, không rollback side effect đã chạy.

**Khi dùng.** Dùng `always()` cho cleanup cần chạy cả khi lifecycle fail; không dùng để biến callback thành durable task.

> [!NOTE]
> Khi kiểm tra, side effect cleanup chạy ở cả success và failure, nhưng không chạy nếu process bị kill trước khi deferred registry được flush.

## Khi dùng

Dùng `always()` cho cleanup cần chạy cả khi lifecycle fail; không dùng để biến callback thành durable task.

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
