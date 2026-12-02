---
id: catalog-14-local-development-tooling-tinker-and-data-inspection-db-connection-getdatabasename
title: DB::connection()->getDatabaseName()
summary: "Tra cứu DB::connection()->getDatabaseName(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Local Tooling
language: PHP
source: Laravel Framework 13.x / api-catalog/14-local-development-tooling/tinker-and-data-inspection.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, local-development-tooling, db-connection-getdatabasename]
related: [catalog-14-local-development-tooling-tinker-and-data-inspection-app-environment, catalog-14-local-development-tooling-tinker-and-data-inspection-model-query, catalog-14-local-development-tooling-tinker-and-data-inspection-db-transaction]
updated: 2026-12-02
---
# DB::connection()->getDatabaseName()

## Bản chất

`DB::connection()->getDatabaseName()` là API được tách riêng từ bài **Tinker và data inspection an toàn**. Context nguồn: **Bảng tổng quan API / Environment và connection evidence**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$connection = DB::connection('mysql');
return [
    'name' => $connection->getDatabaseName(),
    'driver' => $connection->getDriverName(),
    'prefix' => $connection->getTablePrefix(),
];
// Output: tên database/driver/prefix của connection đã resolve, không phải giá trị config suy đoán.
```

**Bản chất.** API đọc metadata từ connection thực. Với read/write split, database name đúng chưa chứng minh query đi đúng role/node hoặc replica đã fresh.

**Khi dùng.** Dùng trước inspect dữ liệu nhạy cảm, migration thủ công hoặc so sánh tenant/database.

> [!NOTE]
> Test connection role, transaction hiện tại và replica lag riêng. Không log password/DSN khi thu thập evidence.

## Khi dùng

Dùng trước inspect dữ liệu nhạy cảm, migration thủ công hoặc so sánh tenant/database.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [app()->environment()](./catalog-14-local-development-tooling-tinker-and-data-inspection-app-environment)
- [Model::query()](./catalog-14-local-development-tooling-tinker-and-data-inspection-model-query)
- [DB::transaction()](./catalog-14-local-development-tooling-tinker-and-data-inspection-db-transaction)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/14-local-development-tooling/tinker-and-data-inspection.md`.
- Bài nguồn: **Tinker và data inspection an toàn**; context: **Bảng tổng quan API / Environment và connection evidence**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
