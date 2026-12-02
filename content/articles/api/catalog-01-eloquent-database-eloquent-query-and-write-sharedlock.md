---
id: catalog-01-eloquent-database-eloquent-query-and-write-sharedlock
title: sharedLock()
summary: "Tra cứu sharedLock(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, sharedlock]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# sharedLock()

## Bản chất

`sharedLock()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Đọc scalar và nhiều result set ở tầng Connection / Bulk write và xử lý nhiều hàng**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$row = DB::transaction(fn () => Product::query()->whereKey($id)->sharedLock()->first());
// Output: row đọc với shared lock theo database; phải nằm trong transaction để có ý nghĩa.
```

**Bản chất.** `sharedLock()` yêu cầu shared/read lock theo grammar/driver; nó bảo vệ lần đọc trong transaction chứ không biến row thành immutable.

**Khi dùng.** Dùng cho read-then-decide trong transaction khi driver hỗ trợ shared lock. Concurrent writer vẫn có thể block/fail theo isolation; shared lock không thay policy, unique constraint hay immutable snapshot.


| API | Loại | Dùng khi | Cảnh báo |
| --- | --- | --- | --- |
| `upsert($rows, $uniqueBy, $update)` | Eloquent/Query Builder bulk write | Đồng bộ nhiều hàng trong ít statement | Database unique indexes/driver quyết định conflict semantics; không chạy lifecycle từng model |
| `$model->increment()` / `decrement()` | Eloquent Model instance đã tồn tại | Cộng/trừ atomic; cập nhật state instance và phát `updating`/`updated` | Không tương đương `save()` đầy đủ; kiểm tra event/cast và invariant |
| `Model::query()->increment()` / `decrement()` | Eloquent Builder bulk SQL | Cộng/trừ hàng theo điều kiện | Không phát event cho từng model; có thể cập nhật `updated_at` |
| `chunkById($size, $callback)` | Builder iteration | Duyệt rồi cập nhật theo key | Thêm điều kiện key; nhóm các điều kiện `OR`; không tạo snapshot |
| `lazyById($size)` | Builder → LazyCollection | Stream theo key, giảm memory | Tương tự chunk-by-id; dữ liệu thay đổi trong lúc quét có ảnh hưởng |
| `lockForUpdate()` | Query Builder/Eloquent Builder | Khóa row trong transaction khi cần serialize cạnh tranh | SQL/hiệu lực tùy driver, index và isolation; không dùng như lock toàn cục |
| `sharedLock()` | Query Builder/Eloquent Builder | Đọc với shared lock theo driver | Khác biệt driver; không thay validation/constraint |


Retry có thể chạy closure nhiều lần. Giữ side effects ngoài transaction hoặc đưa qua outbox/idempotent consumer. Xem database concurrency lab.

Đừng nhầm hai dạng `increment`: gọi trên instance đã hydrate phát `updating` và `updated`, còn gọi trên Builder thực thi bulk update và bỏ qua model events. Nếu observer là nơi ghi audit hoặc đồng bộ domain state, chọn instance operation hoặc phát một sự kiện nghiệp vụ rõ ràng; không dựa vào observer cho bulk SQL.

> [!NOTE]
> Shared lock không ngăn mọi writer ở mọi isolation level; dùng unique/conditional update cho invariant ghi.

## Khi dùng

Dùng cho read-then-decide trong transaction khi driver hỗ trợ shared lock. Concurrent writer vẫn có thể block/fail theo isolation; shared lock không thay policy, unique constraint hay immutable snapshot.

## Khi không dùng

| API | Loại | Dùng khi | Cảnh báo | | --- | --- | --- | --- | | `upsert($rows, $uniqueBy, $update)` | Eloquent/Query Builder bulk write | Đồng bộ nhiều hàng trong ít statement | Database unique indexes/driver quyết định conflict semantics; không chạy lifecycle từng model | | `$model->increment()` / `decrement()` | Eloquent Model instance đã tồn tại | Cộng/trừ atomic; cập nhật state instance và phát `updating`/`updated` | Không tương đương `save()` đầy đủ; kiểm tra event/cast và invariant | | `Model::query()->increment()` / `decrement()` | Eloquent Builder bulk SQL | Cộng/trừ hàng theo điều kiện | Không phát event cho từng model; có thể cập nhật `updated_at` | | `chunkById($size, $callback)` | Builder iteration | Duyệt rồi cập nhật theo key | Thêm điều kiện key; nhóm các điều kiện `OR`; không tạo snapshot | | `lazyById($size)` | Builder → LazyCollection | Stream theo key, giảm memory | Tương tự chunk-by-id; dữ liệu thay đổi trong lúc quét có ảnh hưởng | | `lockForUpdate()` | Query Builder/Eloquent Builder | Khóa row trong transaction khi cần serialize cạnh tranh | SQL/hiệu lực tùy driver, index và isolation; không dùng như lock toàn cục | | `sharedLock()` | Query Builder/Eloquent Builder | Đọc với shared lock theo driver | Khác biệt driver; không thay validation/constraint | Retry có thể chạy closure nhiều lần. Đừng nhầm hai dạng `increment`: gọi trên instance đã hydrate phát `updating` và `updated`, còn gọi trên Builder thực thi bulk update và bỏ qua model events.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Đọc scalar và nhiều result set ở tầng Connection / Bulk write và xử lý nhiều hàng**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
