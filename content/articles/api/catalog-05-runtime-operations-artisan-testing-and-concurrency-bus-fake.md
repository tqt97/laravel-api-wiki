---
id: catalog-05-runtime-operations-artisan-testing-and-concurrency-bus-fake
title: Bus::fake()
summary: "Tra cứu Bus::fake(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, bus-fake]
related: [catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call, catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue, catalog-05-runtime-operations-artisan-testing-and-concurrency-argument]
updated: 2026-12-02
---
# Bus::fake()

## Bản chất

`Bus::fake()` là API được tách riêng từ bài **Artisan, kiểm thử và Concurrency API**. Context nguồn: **Command prompts, output và isolation / Testing fakes và assertions**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Bus::fake();

$service->rebuild($reportId);

Bus::assertDispatched(RebuildReport::class, fn (RebuildReport $job) => $job->reportId === $reportId);
// Output: service đã dispatch job; handler của RebuildReport không được thực thi.
```

**Bản chất.** `Bus::fake()` thay bus dispatcher bằng recorder trong test process. Nó ghi nhận command/job, payload, connection, queue và delay nhưng không chạy handler hoặc listener downstream.

**Khi dùng.** Dùng để test orchestration: service có dispatch đúng job sau khi validate hay không. Dùng `Bus::dispatchSync()` hoặc test handler riêng khi cần chứng minh business logic đã chạy.

> [!NOTE]
> Khi kiểm tra, `assertDispatched()` phải kiểm tra đúng class, payload và timing; fake không chứng minh serialization, after-commit hay worker đã xử lý job.

## Khi dùng

Dùng để test orchestration: service có dispatch đúng job sau khi validate hay không. Dùng `Bus::dispatchSync()` hoặc test handler riêng khi cần chứng minh business logic đã chạy.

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
