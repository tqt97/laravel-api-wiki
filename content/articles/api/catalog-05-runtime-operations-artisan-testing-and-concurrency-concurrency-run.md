---
id: catalog-05-runtime-operations-artisan-testing-and-concurrency-concurrency-run
title: Concurrency::run()
summary: "Tra cứu Concurrency::run(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, concurrency-run]
related: [catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call, catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue, catalog-05-runtime-operations-artisan-testing-and-concurrency-argument]
updated: 2026-12-02
---
# Concurrency::run()

## Bản chất

`Concurrency::run()` là API được tách riêng từ bài **Artisan, kiểm thử và Concurrency API**. Context nguồn: **Time travel và event fake có phạm vi / `Concurrency::run()` và deferred work**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$results = Concurrency::run([
    fn () => Http::get($catalogUrl)->json(),
    fn () => Http::get($pricingUrl)->json(),
]);
// Output: `$results[0]` là catalog và `$results[1]` là pricing theo thứ tự input.
```

**Bản chất.** `Concurrency::run` chạy closures đồng thời theo concurrency driver cấu hình và trả kết quả theo thứ tự tác vụ. Dùng khi các việc độc lập có I/O latency đáng kể; parallelize làm failure/cancellation/timing phức tạp hơn và không làm transaction hay DB writes atomic.

**Khi dùng.** Dùng cho các I/O độc lập có input serializable và timeout riêng. Không dùng cho side effect cần durable completion, shared mutable state hoặc transaction atomic giữa các task.

> [!NOTE]
> Khi kiểm tra, kết quả giữ đúng vị trí closure dù completion order khác; task throw phải có policy fail-fast/aggregate rõ và không làm transaction trở thành atomic.

Closures được serialize hoặc chạy qua process/driver khác tùy cấu hình. Capture object/resource/connection không serialize được có thể thất bại; chỉ truyền dữ liệu nhỏ, serializable và tránh chia sẻ mutable state. Mỗi task có thể mở connection riêng và tăng pressure lên database/service. `Concurrency::defer()` thích hợp cho công việc sau response trong giới hạn lifecycle của process, không phải durable queue.

Không dùng concurrency API cho side effect cần bảo đảm hoàn tất sau process termination; dùng queue bền vững + idempotent handler/outbox. Không coi kết quả của parallel tasks là cùng một database snapshot.

## Khi dùng

Dùng cho các I/O độc lập có input serializable và timeout riêng. Không dùng cho side effect cần durable completion, shared mutable state hoặc transaction atomic giữa các task.

## Khi không dùng

Capture object/resource/connection không serialize được có thể thất bại; chỉ truyền dữ liệu nhỏ, serializable và tránh chia sẻ mutable state. Không dùng concurrency API cho side effect cần bảo đảm hoàn tất sau process termination; dùng queue bền vững + idempotent handler/outbox.

## API liên quan

- [Artisan::call(...)](./catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call)
- [Artisan::queue(...)](./catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue)
- [argument()](./catalog-05-runtime-operations-artisan-testing-and-concurrency-argument)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md`.
- Bài nguồn: **Artisan, kiểm thử và Concurrency API**; context: **Time travel và event fake có phạm vi / `Concurrency::run()` và deferred work**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
