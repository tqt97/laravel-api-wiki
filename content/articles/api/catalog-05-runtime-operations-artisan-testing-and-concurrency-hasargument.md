---
id: catalog-05-runtime-operations-artisan-testing-and-concurrency-hasargument
title: hasArgument()
summary: "Tra cứu hasArgument(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, hasargument]
related: [catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call, catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue, catalog-05-runtime-operations-artisan-testing-and-concurrency-argument]
updated: 2026-12-02
---
# hasArgument()

## Bản chất

`hasArgument()` là API được tách riêng từ bài **Artisan, kiểm thử và Concurrency API**. Context nguồn: **Artisan command API / Command prompts, output và isolation**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$declared = $this->hasArgument('since');

// Output: true nếu command definition có argument này, kể cả value hiện tại là null.
```

**Bản chất.** `hasArgument()` kiểm tra schema của command, không kiểm tra người dùng có truyền value hay value hợp lệ.

**Khi dùng.** Dùng khi code hỗ trợ nhiều command definition hoặc command composition; với command cố định, khai báo signature rõ và tránh branch reflection không cần thiết.

> [!NOTE]
> Khi kiểm tra, `hasArgument()` vẫn trả true khi argument được khai báo nhưng value là null; dùng `argument()`/validation để kết luận input có giá trị.

## Khi dùng

Dùng khi code hỗ trợ nhiều command definition hoặc command composition; với command cố định, khai báo signature rõ và tránh branch reflection không cần thiết.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Artisan::call(...)](./catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call)
- [Artisan::queue(...)](./catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue)
- [argument()](./catalog-05-runtime-operations-artisan-testing-and-concurrency-argument)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md`.
- Bài nguồn: **Artisan, kiểm thử và Concurrency API**; context: **Artisan command API / Command prompts, output và isolation**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
