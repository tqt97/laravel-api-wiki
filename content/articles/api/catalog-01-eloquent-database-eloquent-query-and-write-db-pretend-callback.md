---
id: catalog-01-eloquent-database-eloquent-query-and-write-db-pretend-callback
title: DB::pretend($callback)
summary: "Tra cứu DB::pretend($callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, db-pretend-callback]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# DB::pretend($callback)

## Bản chất

`DB::pretend($callback)` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Đọc sau khi ghi khi dùng read replica / Transaction duration và query inspection**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$queries = DB::pretend(function (): void {
    User::query()->where('active', true)->with('roles')->get();
});
// Output: thu SQL/bindings; database không thực thi nhưng closure PHP vẫn chạy.
```

**Bản chất.** `pretend()` hữu ích để inspect query shape và phát hiện N+1, nhưng không chứng minh query plan, index hoặc behavior của driver thật.

**Khi dùng.** Chỉ truyền callback không có side effect ngoài DB; không dùng nó để “test” email, event, file hoặc provider.

> [!NOTE]
> `pretend()` chỉ cho expected SQL và bindings; nó không chứng minh index, lock hoặc row count. Test performance phải chạy `EXPLAIN`/query thật trên engine và schema mục tiêu, còn `pretend()` chỉ dùng để kiểm tra query shape trước đó.

## Khi dùng

Chỉ truyền callback không có side effect ngoài DB; không dùng nó để “test” email, event, file hoặc provider.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Đọc sau khi ghi khi dùng read replica / Transaction duration và query inspection**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
