---
id: catalog-06-first-party-packages-mongodb-laravel-integration-aggregate
title: aggregate
summary: "Tra cứu aggregate: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/mongodb-laravel-integration.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, aggregate]
related: [catalog-06-first-party-packages-mongodb-laravel-integration-where, catalog-06-first-party-packages-mongodb-laravel-integration-embedded-relations]
updated: 2026-12-02
---
# aggregate

## Bản chất

`aggregate` là API được tách riêng từ bài **MongoDB Laravel Integration: Eloquent, document modeling và giới hạn driver**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$stats = User::raw(fn ($collection) => $collection->aggregate($pipeline));
// Output: aggregation trả cursor/result shape của MongoDB; pipeline phải giới hạn stage, field và cardinality.
```

**Bản chất.** Aggregation phù hợp xử lý gần storage; cần kiểm soát pipeline, memory và driver result shape.

**Khi dùng.** Dùng khi projection/group/join-like pipeline nên chạy gần storage và output đã được giới hạn field. Allowlist stage/operator khi pipeline có input từ user.

> [!WARNING]
> Khi kiểm tra, pipeline có `$limit`/memory budget và không làm lộ field tenant; aggregation failure không được trả raw Mongo error ra API.

## Khi dùng

Dùng khi projection/group/join-like pipeline nên chạy gần storage và output đã được giới hạn field. Allowlist stage/operator khi pipeline có input từ user.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [where](./catalog-06-first-party-packages-mongodb-laravel-integration-where)
- [embedded relations](./catalog-06-first-party-packages-mongodb-laravel-integration-embedded-relations)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/mongodb-laravel-integration.md`.
- Bài nguồn: **MongoDB Laravel Integration: Eloquent, document modeling và giới hạn driver**; context: **Mục lục / Bảng tổng quan API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
