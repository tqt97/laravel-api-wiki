---
id: catalog-13-frontend-and-extensibility-prompts-and-cli-select
title: select()
summary: "Tra cứu select(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Frontend & Extensibility
language: PHP
source: Laravel Framework 13.x / api-catalog/13-frontend-and-extensibility/prompts-and-cli.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, frontend-and-extensibility, select]
related: [catalog-13-frontend-and-extensibility-prompts-and-cli-confirm, catalog-13-frontend-and-extensibility-prompts-and-cli-text, catalog-13-frontend-and-extensibility-prompts-and-cli-ask]
updated: 2026-12-02
---
# select()

## Bản chất

`select()` là API được tách riêng từ bài **Laravel Prompts và CLI ergonomics**. Context nguồn: **Input một giá trị / Selection và dataset**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$driver = select('Driver?', ['redis', 'database'], default: 'redis');
// Output: một value thuộc allowlist; không phải label/index tùy ý từ terminal.
```

**Bản chất.** `select()` giới hạn một lựa chọn trong danh sách; value trả về nên ổn định cho automation/test.

**Khi dùng.** Dùng khi lựa chọn nhỏ và ổn định. Tách label hiển thị khỏi value nội bộ nếu value là identifier nghiệp vụ.

> [!NOTE]
> Với option động, lọc theo authorization trước khi hiển thị và validate value sau prompt. Test default, danh sách rỗng và value đã bị remove.

## Khi dùng

Dùng khi lựa chọn nhỏ và ổn định. Tách label hiển thị khỏi value nội bộ nếu value là identifier nghiệp vụ.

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
