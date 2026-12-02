---
id: catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-validate
title: boost:validate
summary: "Tra cứu boost:validate: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/laravel-boost-agent-workflows.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, boost-validate]
related: [catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-install, catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-update, catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-mcp]
updated: 2026-12-02
---
# boost:validate

## Bản chất

`boost:validate` là API được tách riêng từ bài **Laravel Boost: guidelines, skills, MCP và an toàn cho agent**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```shell
php artisan boost:validate
# Output: configuration/guideline/tool contract được kiểm tra; lỗi trả exit code khác 0 để CI chặn.
```

**Bản chất.** `boost:validate` kiểm tra Boost assets/configuration theo package contract; nó không thay PHPStan, test suite, security scan hoặc review permission của MCP tool.

**Khi dùng.** Dùng sau install/update và trong CI trước khi agent thao tác repo. Kết hợp diff review để kiểm tra nội dung rule, không chỉ exit code.

> [!NOTE]
> Khi kiểm tra, validation fail khi guideline/schema/tool config hỏng và không thực thi write operation; passing validation không chứng minh rule an toàn với mọi prompt/agent.

## Khi dùng

Dùng sau install/update và trong CI trước khi agent thao tác repo. Kết hợp diff review để kiểm tra nội dung rule, không chỉ exit code.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [boost:install](./catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-install)
- [boost:update](./catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-update)
- [boost:mcp](./catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-mcp)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/laravel-boost-agent-workflows.md`.
- Bài nguồn: **Laravel Boost: guidelines, skills, MCP và an toàn cho agent**; context: **Mục lục / Bảng tổng quan API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
