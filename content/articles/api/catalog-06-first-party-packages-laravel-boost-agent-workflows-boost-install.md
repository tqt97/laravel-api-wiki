---
id: catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-install
title: boost:install
summary: "Tra cứu boost:install: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/laravel-boost-agent-workflows.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, boost-install]
related: [catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-validate, catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-update, catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-mcp]
updated: 2026-12-02
---
# boost:install

## Bản chất

`boost:install` là API được tách riêng từ bài **Laravel Boost: guidelines, skills, MCP và an toàn cho agent**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
// php artisan boost:install
// Output: Boost tạo guideline/tool resources trong project; generated diff cần được review trước khi commit.
```

**Bản chất.** Sinh guidelines/tools theo project; phải review file generated trước commit.

**Khi dùng.** Dùng khi khởi tạo Boost trong repo mới; review danh sách file được tạo, loại local-only config và không commit credential/tool permission ngoài policy.

> [!WARNING]
> Khi kiểm tra, generated files đúng allowlist và không ghi đè local customization; chạy install trong branch riêng để diff trước khi commit.

## Khi dùng

Dùng khi khởi tạo Boost trong repo mới; review danh sách file được tạo, loại local-only config và không commit credential/tool permission ngoài policy.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [boost:validate](./catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-validate)
- [boost:update](./catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-update)
- [boost:mcp](./catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-mcp)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/laravel-boost-agent-workflows.md`.
- Bài nguồn: **Laravel Boost: guidelines, skills, MCP và an toàn cho agent**; context: **Mục lục / Bảng tổng quan API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
