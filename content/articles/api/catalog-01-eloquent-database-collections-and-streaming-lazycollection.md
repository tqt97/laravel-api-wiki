---
id: catalog-01-eloquent-database-collections-and-streaming-lazycollection
title: LazyCollection
summary: "Tra cứu LazyCollection: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, lazycollection]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-first]
updated: 2026-12-02
---
# LazyCollection

## Bản chất

`LazyCollection` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Bảng tổng quan API / Chọn đúng nơi chạy phép biến đổi**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$rows = LazyCollection::make(function () use ($handle): Generator {
    while (($row = fgetcsv($handle)) !== false) {
        yield $row;
    }
});
$rows->take(100)->each($consume);
// Output: generator chỉ đọc tới số item consumer yêu cầu; chưa materialize toàn file.
```

**Bản chất.** LazyCollection trì hoãn việc lấy item cho tới khi iterate/terminal operation. Nó giảm peak memory nhưng không làm I/O, callback hoặc source generator trở thành retry-safe.

**Khi dùng.** Dùng cho file/stream/cursor hoặc pipeline lớn; tránh `all()`, `collect()` hoặc operation làm materialize lại toàn bộ nguồn.

> [!NOTE]
> Một generator có thể chỉ đọc được một lần; replay pipeline có thể lặp I/O hoặc side effect.

| Đầu vào | Xử lý ở đâu | Dùng khi | Rủi ro thường gặp |
| --- | --- | --- | --- |
| `Collection` | PHP, toàn bộ items đã nằm trong memory | Tập kết quả nhỏ/vừa, cần nhiều phép biến đổi linh hoạt | `filter()` không giảm rows đọc từ DB; memory tăng theo số items |
| `LazyCollection` | PHP tuần tự, mỗi phần tử được yield khi cần | Đọc file lớn hoặc stream dữ liệu | Bước sau có thể materialize; pipeline vẫn chịu backpressure/IO limits |
| Eloquent/Query Builder | Database trước khi trả rows | Lọc, aggregate, sort, paginate, lock | Semantics SQL/driver; model events khác bulk path |
| `chunkById` / `lazyById` | Nhiều truy vấn theo key | Quét/update tập lớn và tránh offset drift | Không phải snapshot; key cần ổn định và điều kiện OR phải nhóm |

Quy tắc thực tế: đẩy filter/aggregate xuống DB khi đó là semantics truy vấn; dùng Collection cho logic trong PHP; dùng LazyCollection khi nguồn có thể đọc tăng dần và consumer không giữ toàn bộ output.

## Khi dùng

Dùng cho file/stream/cursor hoặc pipeline lớn; tránh `all()`, `collect()` hoặc operation làm materialize lại toàn bộ nguồn.

## Khi không dùng

| Đầu vào | Xử lý ở đâu | Dùng khi | Rủi ro thường gặp | | --- | --- | --- | --- | | `Collection` | PHP, toàn bộ items đã nằm trong memory | Tập kết quả nhỏ/vừa, cần nhiều phép biến đổi linh hoạt | `filter()` không giảm rows đọc từ DB; memory tăng theo số items | | `LazyCollection` | PHP tuần tự, mỗi phần tử được yield khi cần | Đọc file lớn hoặc stream dữ liệu | Bước sau có thể materialize; pipeline vẫn chịu backpressure/IO limits | | Eloquent/Query Builder | Database trước khi trả rows | Lọc, aggregate, sort, paginate, lock | Semantics SQL/driver; model events khác bulk path | | `chunkById` / `lazyById` | Nhiều truy vấn theo key | Quét/update tập lớn và tránh offset drift | Không phải snapshot; key cần ổn định và điều kiện OR phải nhóm | Quy tắc thực tế: đẩy filter/aggregate xuống DB khi đó là semantics truy vấn; dùng Collection cho logic trong PHP; dùng LazyCollection khi nguồn có thể đọc tăng dần và consumer không giữ toàn bộ output.

## API liên quan

- [Collection](./catalog-01-eloquent-database-collections-and-streaming-collection)
- [filter()](./catalog-01-eloquent-database-collections-and-streaming-filter)
- [first()](./catalog-01-eloquent-database-collections-and-streaming-first)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/collections-and-streaming.md`.
- Bài nguồn: **Collection, LazyCollection và truy vấn theo lô**; context: **Bảng tổng quan API / Chọn đúng nơi chạy phép biến đổi**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
