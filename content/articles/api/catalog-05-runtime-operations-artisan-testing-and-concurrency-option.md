---
id: catalog-05-runtime-operations-artisan-testing-and-concurrency-option
title: option()
summary: "Tra cứu option(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, option]
related: [catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call, catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue, catalog-05-runtime-operations-artisan-testing-and-concurrency-argument]
updated: 2026-12-02
---
# option()

## Bản chất

`option()` là API được tách riêng từ bài **Artisan, kiểm thử và Concurrency API**. Context nguồn: **Artisan command API / Command prompts, output và isolation**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$dryRun = $this->option('dry-run');

// Output: đọc named option; boolean/string semantics phụ thuộc signature.
```

**Bản chất.** `option($key)` đọc option được truyền bằng `--name` trong command signature. Option có thể có value hoặc là switch boolean; không nên suy đoán type ngoài definition.

**Khi dùng.** Dùng cho mode như `--dry-run`, `--queue=high`; kiểm tra option combination trước khi chạy side effect.

> [!NOTE]
> Khi kiểm tra, `--dry-run` không tạo side effect và option có value sai bị từ chối; đừng dùng truthiness để phân biệt option boolean với string.

## Khi dùng

Dùng cho mode như `--dry-run`, `--queue=high`; kiểm tra option combination trước khi chạy side effect.

## Khi không dùng

Option có thể có value hoặc là switch boolean; không nên suy đoán type ngoài definition. > [!NOTE] > Khi kiểm tra, `--dry-run` không tạo side effect và option có value sai bị từ chối; đừng dùng truthiness để phân biệt option boolean với string.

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
