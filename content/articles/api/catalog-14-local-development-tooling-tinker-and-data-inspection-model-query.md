---
id: catalog-14-local-development-tooling-tinker-and-data-inspection-model-query
title: Model::query()
summary: "Tra cứu Model::query(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Local Tooling
language: PHP
source: Laravel Framework 13.x / api-catalog/14-local-development-tooling/tinker-and-data-inspection.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, local-development-tooling, model-query]
related: [catalog-14-local-development-tooling-tinker-and-data-inspection-app-environment, catalog-14-local-development-tooling-tinker-and-data-inspection-db-connection-getdatabasename, catalog-14-local-development-tooling-tinker-and-data-inspection-db-transaction]
updated: 2026-12-02
---
# Model::query()

## Bản chất

`Model::query()` là API được tách riêng từ bài **Tinker và data inspection an toàn**. Context nguồn: **Environment và connection evidence / Query và rollback boundary**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$users = User::query()
    ->select(['id', 'email'])
    ->where('active', true)
    ->orderBy('id')
    ->limit(10)
    ->get();
// Output: tối đa 10 user active, chỉ hydrate hai cột được chọn.
```

**Bản chất.** `Model::query()` tạo Eloquent Builder; global scope, local scope, cast và hydration tham gia kết quả. Nó không phải raw SQL proof như `DB::table()`/database client.

**Khi dùng.** Luôn giới hạn cột, dòng và thứ tự khi inspect. Dùng `toSql()`/bindings/EXPLAIN cho query evidence; dùng feature test với fixture cho use-case evidence.

> [!WARNING]
> Tinker query đọc DB thật và có thể lộ PII hoặc hydrate quá nhiều rows. Không truyền path/filter user-controlled vào shell inspection.

## Khi dùng

Luôn giới hạn cột, dòng và thứ tự khi inspect. Dùng `toSql()`/bindings/EXPLAIN cho query evidence; dùng feature test với fixture cho use-case evidence.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [app()->environment()](./catalog-14-local-development-tooling-tinker-and-data-inspection-app-environment)
- [DB::connection()->getDatabaseName()](./catalog-14-local-development-tooling-tinker-and-data-inspection-db-connection-getdatabasename)
- [DB::transaction()](./catalog-14-local-development-tooling-tinker-and-data-inspection-db-transaction)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/14-local-development-tooling/tinker-and-data-inspection.md`.
- Bài nguồn: **Tinker và data inspection an toàn**; context: **Environment và connection evidence / Query và rollback boundary**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
