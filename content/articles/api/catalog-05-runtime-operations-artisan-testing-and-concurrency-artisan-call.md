---
id: catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call
title: Artisan::call(...)
summary: "Tra cứu Artisan::call(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, artisan-call]
related: [catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue, catalog-05-runtime-operations-artisan-testing-and-concurrency-argument, catalog-05-runtime-operations-artisan-testing-and-concurrency-option]
updated: 2026-12-02
---
# Artisan::call(...)

## Bản chất

`Artisan::call(...)` là API được tách riêng từ bài **Artisan, kiểm thử và Concurrency API**. Context nguồn: **Bảng tổng quan API / Artisan command API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$exitCode = Artisan::call('reports:rebuild', ['--since' => '2026-01-01']);
$output = Artisan::output();

// Output: command chạy đồng bộ trong process hiện tại; `$exitCode` và stdout có thể được đọc ngay.
```

**Bản chất.** `Artisan::call()` đưa một command vào application process hiện tại và trả exit code sau khi command kết thúc. Nó giữ cùng memory/config/state của caller, không tạo process isolation hay queue durability.

**Khi dùng.** Dùng cho orchestration nội bộ, test hoặc command wrapper đã kiểm soát input. Với business work dài, cần retry hoặc cần tách memory, gọi application service rồi dispatch job/process thay vì gọi command lồng nhau.

> [!NOTE]
> Khi kiểm tra, exit code khác `0` phải đi vào error path và output không bị coi là business result nếu command chưa hoàn tất. Không gọi command từ HTTP path nếu timeout của request thấp hơn runtime command.

## Khi dùng

Dùng cho orchestration nội bộ, test hoặc command wrapper đã kiểm soát input. Với business work dài, cần retry hoặc cần tách memory, gọi application service rồi dispatch job/process thay vì gọi command lồng nhau.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Artisan::queue(...)](./catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue)
- [argument()](./catalog-05-runtime-operations-artisan-testing-and-concurrency-argument)
- [option()](./catalog-05-runtime-operations-artisan-testing-and-concurrency-option)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md`.
- Bài nguồn: **Artisan, kiểm thử và Concurrency API**; context: **Bảng tổng quan API / Artisan command API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
