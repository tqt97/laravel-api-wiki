---
id: catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-record-rule
title: boost:record-rule
summary: "Tra cứu boost:record-rule: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/laravel-boost-agent-workflows.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, boost-record-rule]
related: [catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-install, catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-validate, catalog-06-first-party-packages-laravel-boost-agent-workflows-boost-update]
updated: 2026-12-02
---
# boost:record-rule

## Bản chất

`boost:record-rule` là API được tách riêng từ bài **Laravel Boost: guidelines, skills, MCP và an toàn cho agent**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
// php artisan boost:record-rule
// Output: rule được ghi vào project workflow/index; wording và phạm vi rule trở thành artifact cần review.
```

**Bản chất.** Ghi rule vào project workflow; rule mới ảnh hưởng agent nên cần review như code/config.

**Khi dùng.** Dùng để ghi project rule có tính ổn định vào workflow chung, sau khi team đã thống nhất wording và phạm vi. Rule nên nói rõ trigger, evidence và giới hạn.

> [!NOTE]
> Khi kiểm tra, rule mới được version-control, không mâu thuẫn AGENTS/policy và không biến preference thành quyền thực thi.

## Khi dùng

Dùng để ghi project rule có tính ổn định vào workflow chung, sau khi team đã thống nhất wording và phạm vi. Rule nên nói rõ trigger, evidence và giới hạn.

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
