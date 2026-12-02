---
id: catalog-06-first-party-packages-mongodb-laravel-integration-where
title: where
summary: "Tra cứu where: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/mongodb-laravel-integration.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, where]
related: [catalog-06-first-party-packages-mongodb-laravel-integration-aggregate, catalog-06-first-party-packages-mongodb-laravel-integration-embedded-relations]
updated: 2026-12-02
---
# where

## Bản chất

`where` là API được tách riêng từ bài **MongoDB Laravel Integration: Eloquent, document modeling và giới hạn driver**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$users = User::where('tenant_id', $tenantId)->where('active', true)->get();
// Output: chỉ trả active documents của tenant; BSON type và compound index quyết định query plan.
```

**Bản chất.** where xây filter document; index và type của field quyết định query plan.

**Khi dùng.** Dùng filter field có index và BSON type thống nhất; scope tenant trước khi query và kiểm tra explain cho collection lớn.

> [!WARNING]
> Khi kiểm tra, query chỉ trả document trong tenant/field allowlist; không nối field/operator từ user vào `where` hoặc dùng thiếu index cho endpoint public.

## Khi dùng

Dùng filter field có index và BSON type thống nhất; scope tenant trước khi query và kiểm tra explain cho collection lớn.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [aggregate](./catalog-06-first-party-packages-mongodb-laravel-integration-aggregate)
- [embedded relations](./catalog-06-first-party-packages-mongodb-laravel-integration-embedded-relations)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/mongodb-laravel-integration.md`.
- Bài nguồn: **MongoDB Laravel Integration: Eloquent, document modeling và giới hạn driver**; context: **Mục lục / Bảng tổng quan API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
