---
id: catalog-05-runtime-operations-artisan-testing-and-concurrency-argument
title: argument()
summary: "Tra cứu argument(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, argument]
related: [catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call, catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue, catalog-05-runtime-operations-artisan-testing-and-concurrency-option]
updated: 2026-12-02
---
# argument()

## Bản chất

`argument()` là API được tách riêng từ bài **Artisan, kiểm thử và Concurrency API**. Context nguồn: **Artisan command API / Command prompts, output và isolation**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$since = $this->argument('since');

// Output: đọc positional argument đã khai báo; thiếu argument trả null nếu không required.
```

**Bản chất.** `argument($key)` đọc một argument theo tên trong command signature. Nó không validate business format và không nên tự query/mutate domain state.

**Khi dùng.** Dùng sau khi command definition đã khai báo argument; parse/validate rồi truyền value vào application service.

> [!NOTE]
> Khi kiểm tra, argument thiếu/không hợp lệ bị chặn ở validation layer trước service; `argument()` tự nó chỉ đọc raw input.

## Khi dùng

Dùng sau khi command definition đã khai báo argument; parse/validate rồi truyền value vào application service.

## Khi không dùng

Nó không validate business format và không nên tự query/mutate domain state.

## API liên quan

- [Artisan::call(...)](./catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call)
- [Artisan::queue(...)](./catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue)
- [option()](./catalog-05-runtime-operations-artisan-testing-and-concurrency-option)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md`.
- Bài nguồn: **Artisan, kiểm thử và Concurrency API**; context: **Artisan command API / Command prompts, output và isolation**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
