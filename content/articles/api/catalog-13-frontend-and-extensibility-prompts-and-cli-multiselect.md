---
id: catalog-13-frontend-and-extensibility-prompts-and-cli-multiselect
title: multiselect()
summary: "Tra cứu multiselect(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Frontend & Extensibility
language: PHP
source: Laravel Framework 13.x / api-catalog/13-frontend-and-extensibility/prompts-and-cli.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, frontend-and-extensibility, multiselect]
related: [catalog-13-frontend-and-extensibility-prompts-and-cli-confirm, catalog-13-frontend-and-extensibility-prompts-and-cli-text, catalog-13-frontend-and-extensibility-prompts-and-cli-ask]
updated: 2026-12-02
---
# multiselect()

## Bản chất

`multiselect()` là API được tách riêng từ bài **Laravel Prompts và CLI ergonomics**. Context nguồn: **Input một giá trị / Selection và dataset**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$features = multiselect(
    'Features?',
    ['cache', 'queue', 'webhooks'],
    default: ['cache'],
);
// Output: list value thuộc allowlist; empty selection được xử lý theo policy command.
```

**Bản chất.** `multiselect()` trả nhiều lựa chọn từ allowlist. Nó không tự kiểm tra combination business rule hoặc quyền trên từng option.

**Khi dùng.** Dùng cho tập option nhỏ; validate empty/combination và normalize order trước khi chạy use case.

> [!WARNING]
> Không nạp dataset lớn vào prompt. Option list phải được authorize/filter trước; test duplicate, empty list và invalid combination.

## Khi dùng

Dùng cho tập option nhỏ; validate empty/combination và normalize order trước khi chạy use case.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [confirm()](./catalog-13-frontend-and-extensibility-prompts-and-cli-confirm)
- [text()](./catalog-13-frontend-and-extensibility-prompts-and-cli-text)
- [ask()](./catalog-13-frontend-and-extensibility-prompts-and-cli-ask)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/13-frontend-and-extensibility/prompts-and-cli.md`.
- Bài nguồn: **Laravel Prompts và CLI ergonomics**; context: **Input một giá trị / Selection và dataset**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
