---
id: catalog-13-frontend-and-extensibility-prompts-and-cli-secret
title: secret()
summary: "Tra cứu secret(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Frontend & Extensibility
language: PHP
source: Laravel Framework 13.x / api-catalog/13-frontend-and-extensibility/prompts-and-cli.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, frontend-and-extensibility, secret]
related: [catalog-13-frontend-and-extensibility-prompts-and-cli-confirm, catalog-13-frontend-and-extensibility-prompts-and-cli-text, catalog-13-frontend-and-extensibility-prompts-and-cli-ask]
updated: 2026-12-02
---
# secret()

## Bản chất

`secret()` là API được tách riêng từ bài **Laravel Prompts và CLI ergonomics**. Context nguồn: **Bảng tổng quan API / Input một giá trị**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$token = secret('API token:');
if ($token === '') {
    $this->error('Token is required.');
    return self::INVALID;
}
// Output: token không echo trên terminal; không được đưa vào output/log/argument.
```

**Bản chất.** `secret()` nhập credential không echo; nó không mã hóa, lưu trữ, rotate hoặc tự redacted mọi error context.

**Khi dùng.** Dùng cho credential nhập tay; CI nên lấy secret manager/env và không pipe secret vào command argument.

> [!WARNING]
> Redact exception/log và test non-TTY fallback. Secret trong memory/process vẫn cần lifecycle/permission policy riêng.

## Khi dùng

Dùng cho credential nhập tay; CI nên lấy secret manager/env và không pipe secret vào command argument.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [confirm()](./catalog-13-frontend-and-extensibility-prompts-and-cli-confirm)
- [text()](./catalog-13-frontend-and-extensibility-prompts-and-cli-text)
- [ask()](./catalog-13-frontend-and-extensibility-prompts-and-cli-ask)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/13-frontend-and-extensibility/prompts-and-cli.md`.
- Bài nguồn: **Laravel Prompts và CLI ergonomics**; context: **Bảng tổng quan API / Input một giá trị**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
