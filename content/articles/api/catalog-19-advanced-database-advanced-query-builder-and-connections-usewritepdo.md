---
id: catalog-19-advanced-database-advanced-query-builder-and-connections-usewritepdo
title: useWritePdo()
summary: "Tra cứu useWritePdo(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Advanced Database
language: PHP
source: Laravel Framework 13.x / api-catalog/19-advanced-database/advanced-query-builder-and-connections.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, advanced-database, usewritepdo]
related: [catalog-19-advanced-database-advanced-query-builder-and-connections-db-table, catalog-19-advanced-database-advanced-query-builder-and-connections-selectraw, catalog-19-advanced-database-advanced-query-builder-and-connections-whereexists]
updated: 2026-12-02
---
# useWritePdo()

## Bản chất

`useWritePdo()` là API được tách riêng từ bài **Advanced Query Builder và connections**. Context nguồn: **Raw SQL và bindings / Connection ownership**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$order->update(['status' => 'paid']);

$fresh = Order::query()
    ->useWritePdo()
    ->whereKey($order->id)
    ->firstOrFail();

// Output: lần đọc critical đi writer, tránh replica lag ngay sau mutation.
```

**Bản chất.** `useWritePdo()` chọn write PDO cho query đó trong topology read/write. Nó không đợi replica catch up và không tạo transaction.

**Khi dùng.** Dùng cho read-after-write ngắn hạn như redirect detail hoặc idempotency response. Nếu consistency không strict, sticky connection/UX pending state có thể giảm tải writer tốt hơn việc ép mọi query về writer.

> [!NOTE]
> Khi kiểm tra, query có `useWritePdo()` phải được route tới writer; nó không được làm thay đổi transaction isolation hoặc được ghi nhận như bằng chứng replica đã catch up.

## Khi dùng

Dùng cho read-after-write ngắn hạn như redirect detail hoặc idempotency response. Nếu consistency không strict, sticky connection/UX pending state có thể giảm tải writer tốt hơn việc ép mọi query về writer.

## Khi không dùng

```php $order->update(['status' => 'paid']); $fresh = Order::query()     ->useWritePdo()     ->whereKey($order->id)     ->firstOrFail(); // Output: lần đọc critical đi writer, tránh replica lag ngay sau mutation.

## API liên quan

- [DB::table()](./catalog-19-advanced-database-advanced-query-builder-and-connections-db-table)
- [selectRaw()](./catalog-19-advanced-database-advanced-query-builder-and-connections-selectraw)
- [whereExists()](./catalog-19-advanced-database-advanced-query-builder-and-connections-whereexists)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/19-advanced-database/advanced-query-builder-and-connections.md`.
- Bài nguồn: **Advanced Query Builder và connections**; context: **Raw SQL và bindings / Connection ownership**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
