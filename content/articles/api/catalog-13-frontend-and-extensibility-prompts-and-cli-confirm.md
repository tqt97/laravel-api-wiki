---
id: catalog-13-frontend-and-extensibility-prompts-and-cli-confirm
title: confirm()
summary: "Tra cứu confirm(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Frontend & Extensibility
language: PHP
source: Laravel Framework 13.x / api-catalog/13-frontend-and-extensibility/prompts-and-cli.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, frontend-and-extensibility, confirm]
related: [catalog-13-frontend-and-extensibility-prompts-and-cli-text, catalog-13-frontend-and-extensibility-prompts-and-cli-ask, catalog-13-frontend-and-extensibility-prompts-and-cli-secret]
updated: 2026-12-02
---
# confirm()

## Bản chất

`confirm()` là API được tách riêng từ bài **Laravel Prompts và CLI ergonomics**. Context nguồn: **Bảng tổng quan API / Input một giá trị**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$approved = confirm('Xóa artifact cũ?', default: false);
if (! $approved) {
    return self::SUCCESS;
}
// Output: true chỉ khi user xác nhận; default false giữ an toàn khi không tương tác.
```

**Bản chất.** `confirm()` trả boolean từ TTY hoặc default theo policy. Nó không authorize user và không bảo đảm command đang chạy trong interactive terminal.

**Khi dùng.** Dùng trước destructive mutation; có `--force`/`--no-interaction` contract rõ cho automation.

> [!IMPORTANT]
> Non-interactive mode không được tự coi là `true`. Test default, `--force`, abort path và đảm bảo không có mutation khi câu trả lời false.

## Khi dùng

Dùng trước destructive mutation; có `--force`/`--no-interaction` contract rõ cho automation.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [text()](./catalog-13-frontend-and-extensibility-prompts-and-cli-text)
- [ask()](./catalog-13-frontend-and-extensibility-prompts-and-cli-ask)
- [secret()](./catalog-13-frontend-and-extensibility-prompts-and-cli-secret)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/13-frontend-and-extensibility/prompts-and-cli.md`.
- Bài nguồn: **Laravel Prompts và CLI ergonomics**; context: **Bảng tổng quan API / Input một giá trị**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
