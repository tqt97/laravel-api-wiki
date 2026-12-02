---
id: catalog-10-testing-developer-tools-testing-http-database-fakes-queue-assertpushed
title: Queue::assertPushed()
summary: "Tra cứu Queue::assertPushed(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Testing & Tools
language: PHP
source: Laravel Framework 13.x / api-catalog/10-testing-developer-tools/testing-http-database-fakes.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, testing-developer-tools, queue-assertpushed]
related: [catalog-10-testing-developer-tools-testing-http-database-fakes-assertcreated, catalog-10-testing-developer-tools-testing-http-database-fakes-assertjsonpath, catalog-10-testing-developer-tools-testing-http-database-fakes-assertdatabasehas]
updated: 2026-12-02
---
# Queue::assertPushed()

## Bản chất

`Queue::assertPushed()` là API được tách riêng từ bài **HTTP, database và fakes**. Context nguồn: **HTTP và database assertions / Outbound và async fakes**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Queue::fake();
$order = Order::factory()->create();
$order->fulfill();

Queue::assertPushed(FulfillOrder::class, fn (FulfillOrder $job) =>
    $job->orderId === $order->id
);
// Output: dispatch intent và payload job được ghi nhận; job chưa chạy.
```

**Bản chất.** Queue fake chặn push và lưu job để assertion. Nó không serialize/unserialize, chạy worker, retry, visibility timeout hoặc after-commit behavior.

**Khi dùng.** Dùng để kiểm tra service/command dispatch đúng job, queue và connection.

> [!IMPORTANT]
> Test handler riêng và integration test queue khi cần proof serialization/worker. `assertPushed()` không chứng minh job đã xử lý hoặc side effect thành công.

## Khi dùng

Dùng để kiểm tra service/command dispatch đúng job, queue và connection.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [assertCreated()](./catalog-10-testing-developer-tools-testing-http-database-fakes-assertcreated)
- [assertJsonPath()](./catalog-10-testing-developer-tools-testing-http-database-fakes-assertjsonpath)
- [assertDatabaseHas()](./catalog-10-testing-developer-tools-testing-http-database-fakes-assertdatabasehas)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/10-testing-developer-tools/testing-http-database-fakes.md`.
- Bài nguồn: **HTTP, database và fakes**; context: **HTTP và database assertions / Outbound và async fakes**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
