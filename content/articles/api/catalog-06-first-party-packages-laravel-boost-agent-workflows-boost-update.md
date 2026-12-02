---
id: catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-update
title: boost:update
summary: "Tra cứu boost:update: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/laravel-boost-agent-workflows.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, boost-update]
related: [catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-install, catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-validate, catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-mcp]
updated: 2026-12-02
---
# boost:update

## Bản chất

`boost:update` là API được tách riêng từ bài **Laravel Boost: guidelines, skills, MCP và an toàn cho agent**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
// php artisan boost:update --no-discover
// Output: `--no-discover` chỉ refresh resources hiện có, không tự thêm guidance từ package mới.
```

**Bản chất.** Cập nhật tài nguyên đã chọn; --no-discover tránh tự thêm package guidance ngoài ý muốn.

**Khi dùng.** Dùng khi package/guideline thay đổi và muốn đồng bộ tài nguyên đã chọn. `--no-discover` phù hợp khi muốn update có phạm vi cố định, không tự quét thêm package.

> [!WARNING]
> Khi kiểm tra, diff chỉ chứa file/version đã dự kiến; update có thể thay đổi instruction agent nên phải review như code, không chạy mù trong CI production.

## Khi dùng

Dùng khi package/guideline thay đổi và muốn đồng bộ tài nguyên đã chọn. `--no-discover` phù hợp khi muốn update có phạm vi cố định, không tự quét thêm package.

## Khi không dùng

``` **Bản chất.** Cập nhật tài nguyên đã chọn; --no-discover tránh tự thêm package guidance ngoài ý muốn.

## API liên quan

- [boost:install](./catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-install)
- [boost:validate](./catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-validate)
- [boost:mcp](./catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-mcp)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/laravel-boost-agent-workflows.md`.
- Bài nguồn: **Laravel Boost: guidelines, skills, MCP và an toàn cho agent**; context: **Mục lục / Bảng tổng quan API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
