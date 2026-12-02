---
id: catalog-13-frontend-and-extensibility-prompts-and-cli-search
title: search()
summary: "Tra cứu search(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Frontend & Extensibility
language: PHP
source: Laravel Framework 13.x / api-catalog/13-frontend-and-extensibility/prompts-and-cli.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, frontend-and-extensibility, search]
related: [catalog-13-frontend-and-extensibility-prompts-and-cli-confirm, catalog-13-frontend-and-extensibility-prompts-and-cli-text, catalog-13-frontend-and-extensibility-prompts-and-cli-ask]
updated: 2026-12-02
---
# search()

## Bản chất

`search()` là API được tách riêng từ bài **Laravel Prompts và CLI ergonomics**. Context nguồn: **Input một giá trị / Selection và dataset**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$service = search(
    'Service?',
    fn (string $value) => collect(['billing', 'catalog', 'search'])
        ->filter(fn (string $name) => str_contains($name, $value))
        ->values()
        ->all(),
);
// Output: một value sau khi filter tương tác; dataset callback được gọi theo input search.
```

**Bản chất.** `search()` là prompt adapter cho dataset động; callback tìm kiếm không phải authorization hoặc persistence query contract.

**Khi dùng.** Dùng khi dataset cần lọc theo text. Với danh sách lớn, filter/paging tại source và giới hạn request/latency.

> [!IMPORTANT]
> Dataset không được chứa option user không có quyền biết. Test no-result, timeout/source failure và lựa chọn value đã biến mất trước khi mutation.

## Khi dùng

Dùng khi dataset cần lọc theo text. Với danh sách lớn, filter/paging tại source và giới hạn request/latency.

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
