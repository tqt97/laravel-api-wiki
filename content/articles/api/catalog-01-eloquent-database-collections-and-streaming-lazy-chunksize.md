---
id: catalog-01-eloquent-database-collections-and-streaming-lazy-chunksize
title: lazy($chunkSize)
summary: "Tra cứu lazy($chunkSize): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, lazy-chunksize]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# lazy($chunkSize)

## Bản chất

`lazy($chunkSize)` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Biến đổi Collection hữu ích / LazyCollection và nguồn dữ liệu lớn**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$ids = User::query()->where('active', true)->lazy(500)
    ->map(fn (User $user) => $user->getKey())
    ->take(3)
    ->all();
// Output: [101, 102, 103] (ví dụ); query tiếp theo chỉ mở khi consumer cần batch kế.
```

**Bản chất.** `lazy()` trên Eloquent Builder thực hiện nhiều query theo batch rồi trả về `LazyCollection`, khác `cursor()` ở chỗ mỗi batch có thể eager load relation và giải phóng model batch trước.

**Khi dùng.** Dùng khi muốn giữ memory ổn định bằng các query chunk và predicate/order ổn định. Khi callback thay đổi key/filter, `lazy()` có thể skip/duplicate; dùng `lazyById()` và lưu checkpoint để có tiêu chí kiểm chứng rõ.

> [!NOTE]
> `lazy()` không phải snapshot; row insert/delete giữa các batch có thể làm kết quả thay đổi.

## Khi dùng

Dùng khi muốn giữ memory ổn định bằng các query chunk và predicate/order ổn định. Khi callback thay đổi key/filter, `lazy()` có thể skip/duplicate; dùng `lazyById()` và lưu checkpoint để có tiêu chí kiểm chứng rõ.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Collection](./catalog-01-eloquent-database-collections-and-streaming-collection)
- [filter()](./catalog-01-eloquent-database-collections-and-streaming-filter)
- [LazyCollection](./catalog-01-eloquent-database-collections-and-streaming-lazycollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/collections-and-streaming.md`.
- Bài nguồn: **Collection, LazyCollection và truy vấn theo lô**; context: **Biến đổi Collection hữu ích / LazyCollection và nguồn dữ liệu lớn**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
