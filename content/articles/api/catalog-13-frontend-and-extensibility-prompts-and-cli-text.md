---
id: catalog-13-frontend-and-extensibility-prompts-and-cli-text
title: text()
summary: "Tra cứu text(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Frontend & Extensibility
language: PHP
source: Laravel Framework 13.x / api-catalog/13-frontend-and-extensibility/prompts-and-cli.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, frontend-and-extensibility, text]
related: [catalog-13-frontend-and-extensibility-prompts-and-cli-confirm, catalog-13-frontend-and-extensibility-prompts-and-cli-ask, catalog-13-frontend-and-extensibility-prompts-and-cli-secret]
updated: 2026-12-02
---
# text()

## Bản chất

`text()` là API được tách riêng từ bài **Laravel Prompts và CLI ergonomics**. Context nguồn: **Bảng tổng quan API / Input một giá trị**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$name = text('Tên report?', default: 'daily');
$name = trim($name);
if ($name === '') {
    throw new InvalidArgumentException('Name is required.');
}
// Output: text đã chuẩn hóa hoặc validation error; domain action chưa chạy khi input invalid.
```

**Bản chất.** Hai API đọc text interactive và có thể nhận default/validation. Chúng chỉ parse/input UX, không thay business validation hoặc config source.

**Khi dùng.** Dùng cho human-friendly command; option/env nên có cùng semantic để CI có thể chạy lặp lại.

> [!WARNING]
> Test không có TTY, empty input, validation retry và exit code. Không để prompt chặn scheduler/queue worker.

## Khi dùng

Dùng cho human-friendly command; option/env nên có cùng semantic để CI có thể chạy lặp lại.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [confirm()](./catalog-13-frontend-and-extensibility-prompts-and-cli-confirm)
- [ask()](./catalog-13-frontend-and-extensibility-prompts-and-cli-ask)
- [secret()](./catalog-13-frontend-and-extensibility-prompts-and-cli-secret)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/13-frontend-and-extensibility/prompts-and-cli.md`.
- Bài nguồn: **Laravel Prompts và CLI ergonomics**; context: **Bảng tổng quan API / Input một giá trị**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
