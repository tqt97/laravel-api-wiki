---
id: catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue
title: Artisan::queue(...)
summary: "Tra cứu Artisan::queue(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, artisan-queue]
related: [catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call, catalog-05-runtime-operations-artisan-testing-and-concurrency-argument, catalog-05-runtime-operations-artisan-testing-and-concurrency-option]
updated: 2026-12-02
---
# Artisan::queue(...)

## Bản chất

`Artisan::queue(...)` là API được tách riêng từ bài **Artisan, kiểm thử và Concurrency API**. Context nguồn: **Bảng tổng quan API / Artisan command API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$pending = Artisan::queue('reports:rebuild', ['--since' => '2026-01-01']);

// Output: command được đưa vào queue; việc chạy, retry và failure chuyển sang worker lifecycle.
```

**Bản chất.** `Artisan::queue()` serialize command và parameters để worker thực thi sau, nên boundary chuyển từ caller sang queue. Nó không đồng nghĩa command đã chạy thành công và không thay thế idempotency của command handler.

**Khi dùng.** Dùng khi command phù hợp queue serialization và có thể chạy ngoài request. Nếu cần payload/queue/tries rõ hoặc muốn test business logic độc lập, dispatch job/application service tường minh sẽ dễ kiểm soát hơn.

> [!WARNING]
> Khi kiểm tra, queue push thành công chỉ chứng minh producer đã enqueue; cần test serialization, retry, timeout và duplicate execution riêng. Không truyền closure, resource hoặc state request sống vào command parameters.

## Khi dùng

Dùng khi command phù hợp queue serialization và có thể chạy ngoài request. Nếu cần payload/queue/tries rõ hoặc muốn test business logic độc lập, dispatch job/application service tường minh sẽ dễ kiểm soát hơn.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Artisan::call(...)](./catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call)
- [argument()](./catalog-05-runtime-operations-artisan-testing-and-concurrency-argument)
- [option()](./catalog-05-runtime-operations-artisan-testing-and-concurrency-option)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md`.
- Bài nguồn: **Artisan, kiểm thử và Concurrency API**; context: **Bảng tổng quan API / Artisan command API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
