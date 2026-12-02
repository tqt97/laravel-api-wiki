---
id: catalog-06-first-party-packages-mongodb-laravel-integration-embedded-relations
title: embedded relations
summary: "Tra cứu embedded relations: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/mongodb-laravel-integration.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, embedded-relations]
related: [catalog-06-first-party-packages-mongodb-laravel-integration-where, catalog-06-first-party-packages-mongodb-laravel-integration-aggregate]
updated: 2026-12-02
---
# embedded relations

## Bản chất

`embedded relations` là API được tách riêng từ bài **MongoDB Laravel Integration: Eloquent, document modeling và giới hạn driver**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$order->items()->createMany($items);
// Output: child documents được ghi vào mảng embedded của Order; document size và atomic update budget vẫn áp dụng.
```

**Bản chất.** Embedded data giảm round-trip nhưng tăng kích thước document và coupling lifecycle; reference phù hợp aggregate độc lập.

**Khi dùng.** Dùng cho child data bounded, đọc cùng aggregate và cần atomic update trong một document. Chọn reference relation khi child có lifecycle/access pattern riêng.

> [!NOTE]
> Khi kiểm tra, document size/update cost vẫn trong budget; embedded không phải shortcut để bỏ authorization hoặc normalize dữ liệu tăng trưởng vô hạn.

## Khi dùng

Dùng cho child data bounded, đọc cùng aggregate và cần atomic update trong một document. Chọn reference relation khi child có lifecycle/access pattern riêng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [where](./catalog-06-first-party-packages-mongodb-laravel-integration-where)
- [aggregate](./catalog-06-first-party-packages-mongodb-laravel-integration-aggregate)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/mongodb-laravel-integration.md`.
- Bài nguồn: **MongoDB Laravel Integration: Eloquent, document modeling và giới hạn driver**; context: **Mục lục / Bảng tổng quan API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
