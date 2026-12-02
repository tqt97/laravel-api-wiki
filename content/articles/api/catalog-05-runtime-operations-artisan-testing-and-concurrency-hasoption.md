---
id: catalog-05-runtime-operations-artisan-testing-and-concurrency-hasoption
title: hasOption()
summary: "Tra cứu hasOption(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, hasoption]
related: [catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call, catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue, catalog-05-runtime-operations-artisan-testing-and-concurrency-argument]
updated: 2026-12-02
---
# hasOption()

## Bản chất

`hasOption()` là API được tách riêng từ bài **Artisan, kiểm thử và Concurrency API**. Context nguồn: **Artisan command API / Command prompts, output và isolation**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$declared = $this->hasOption('dry-run');

// Output: true nếu option có trong definition, không nói option có đang bật hay không.
```

**Bản chất.** `hasOption()` kiểm tra option declaration. Phân biệt nó với `$this->option('dry-run')`, vốn đọc value hiện tại.

**Khi dùng.** Dùng khi command wrapper cần kiểm tra capability của command; không dùng thay validation của option value.

> [!NOTE]
> Khi kiểm tra, option có trong signature nhưng đang off vẫn trả true; chỉ `option('dry-run')` mới cho biết trạng thái/value hiện tại.

- `argument()`, `option()`, `hasArgument()`, `hasOption()` đọc input khai báo; validate input ngay ở boundary command.
- `confirm`, `choice`, `ask`, `secret`, `anticipate`, `suggest` là UX cho terminal; command automation nên có option/non-interactive mode thay vì phụ thuộc prompt.
- `info`, `warn`, `error`, `line`, `table`, `withProgressBar` định dạng output; đừng dùng log API làm stdout contract.
- `Isolatable` + `--isolated`: dùng atomic cache lock để ngăn cùng command chạy đồng thời; cần cache driver phù hợp và các server dùng chung cache. Không thay row lock/unique constraint cho dữ liệu.
- `--isolated=12`: có thể chọn exit code nếu không lấy được lock; nếu bỏ giá trị, command mặc định có thể kết thúc thành công dù instance khác đang chạy.

## Khi dùng

Dùng khi command wrapper cần kiểm tra capability của command; không dùng thay validation của option value.

## Khi không dùng

- `info`, `warn`, `error`, `line`, `table`, `withProgressBar` định dạng output; đừng dùng log API làm stdout contract.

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
