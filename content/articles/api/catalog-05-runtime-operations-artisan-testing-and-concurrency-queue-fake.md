---
id: catalog-05-runtime-operations-artisan-testing-and-concurrency-queue-fake
title: Queue::fake()
summary: "Tra cứu Queue::fake(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, queue-fake]
related: [catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call, catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue, catalog-05-runtime-operations-artisan-testing-and-concurrency-argument]
updated: 2026-12-02
---
# Queue::fake()

## Bản chất

`Queue::fake()` là API được tách riêng từ bài **Artisan, kiểm thử và Concurrency API**. Context nguồn: **Command prompts, output và isolation / Testing fakes và assertions**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Queue::fake();

$service->rebuild($reportId);

Queue::assertPushed(RebuildReport::class, fn (RebuildReport $job) =>
    $job->reportId === $reportId && $job->queue === 'reports'
);
// Output: job được ghi nhận ở queue `reports`; worker không chạy trong test này.
```

**Bản chất.** `Queue::fake()` chặn push xuống queue connection và lưu job để assertion. Nó kiểm tra producer contract, không kiểm tra broker, serialization, worker retry hoặc downstream side effect.

**Khi dùng.** Dùng để xác nhận queue name, delay, connection và payload trước delivery. Chạy integration test với broker thật khi cần kiểm tra serialization hoặc worker behavior.

> [!NOTE]
> Khi kiểm tra, nên phân biệt `Queue::assertPushed()` với trạng thái đã xử lý: pushed chỉ chứng minh producer gọi queue, không chứng minh job đã hoàn tất.

## Khi dùng

Dùng để xác nhận queue name, delay, connection và payload trước delivery. Chạy integration test với broker thật khi cần kiểm tra serialization hoặc worker behavior.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Artisan::call(...)](./catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call)
- [Artisan::queue(...)](./catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue)
- [argument()](./catalog-05-runtime-operations-artisan-testing-and-concurrency-argument)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md`.
- Bài nguồn: **Artisan, kiểm thử và Concurrency API**; context: **Command prompts, output và isolation / Testing fakes và assertions**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
