---
id: catalog-05-runtime-operations-artisan-testing-and-concurrency-bus-dispatchsync
title: Bus::dispatchSync
summary: "Tra cứu Bus::dispatchSync: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, bus-dispatchsync]
related: [catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call, catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue, catalog-05-runtime-operations-artisan-testing-and-concurrency-argument]
updated: 2026-12-02
---
# Bus::dispatchSync

## Bản chất

`Bus::dispatchSync` là API được tách riêng từ bài **Artisan, kiểm thử và Concurrency API**. Context nguồn: **Command prompts, output và isolation / Testing fakes và assertions**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$result = Bus::dispatchSync(new RebuildReport($reportId));
// Output: handler chạy trong process hiện tại và trả result/throw exception ngay tại call site.
```

**Bản chất.** `Bus::dispatchSync()` bypass queue worker và thực thi job handler đồng bộ trong caller. Exception, transaction scope, memory và timeout thuộc process hiện tại; không có retry/visibility timeout của queue.

**Khi dùng.** Dùng cho command cần kết quả ngay hoặc test handler qua dispatch pipeline. Không dùng để giả lập durable delivery cho email, webhook hoặc workload dài.

> [!NOTE]
> Khi kiểm tra, side effect xuất hiện ngay hoặc exception được throw ngay; nếu caller retry request, handler phải idempotent vì synchronous dispatch không tự chống duplicate.

## Khi dùng

Dùng cho command cần kết quả ngay hoặc test handler qua dispatch pipeline. Không dùng để giả lập durable delivery cho email, webhook hoặc workload dài.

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
