---
id: catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-mcp
title: boost:mcp
summary: "Tra cứu boost:mcp: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/laravel-boost-agent-workflows.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, boost-mcp]
related: [catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-install, catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-validate, catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-update]
updated: 2026-12-02
---
# boost:mcp

## Bản chất

`boost:mcp` là API được tách riêng từ bài **Laravel Boost: guidelines, skills, MCP và an toàn cho agent**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
// php artisan boost:mcp
// Output: MCP capability được đăng ký theo workspace/client config; quyền tool vẫn cần allowlist và approval.
```

**Bản chất.** Đăng ký capability MCP; quyền đọc code/schema/log phải giới hạn theo workspace và process.

**Khi dùng.** Dùng để khởi động MCP capability phục vụ agent development với workspace đã allowlist. Tách local tool khỏi endpoint production và giới hạn read/write/execute capability.

> [!WARNING]
> Khi kiểm tra, MCP server không đọc secret/tenant data ngoài scope và mọi tool write có approval/audit; discovery không phải authorization.

## Khi dùng

Dùng để khởi động MCP capability phục vụ agent development với workspace đã allowlist. Tách local tool khỏi endpoint production và giới hạn read/write/execute capability.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [boost:install](./catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-install)
- [boost:validate](./catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-validate)
- [boost:update](./catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-update)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/laravel-boost-agent-workflows.md`.
- Bài nguồn: **Laravel Boost: guidelines, skills, MCP và an toàn cho agent**; context: **Mục lục / Bảng tổng quan API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
