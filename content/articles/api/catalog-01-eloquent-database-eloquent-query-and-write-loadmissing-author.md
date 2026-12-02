---
id: catalog-01-eloquent-database-eloquent-query-and-write-loadmissing-author
title: loadMissing('author')
summary: "Tra cứu loadMissing('author'): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, loadmissing-author]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# loadMissing('author')

## Bản chất

`loadMissing('author')` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Scalar `OrFail` và callback fallback / Eager loading và quan hệ**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$post = Post::query()->firstOrFail();
$post->loadMissing('author');
// Output: chỉ load author nếu relation chưa có trong model.
```

**Bản chất.** `loadMissing('author')` mutate model/collection hiện có và chỉ query relation chưa loaded; gọi ở từng item có thể tạo N+1.

**Khi dùng.** Dùng ở boundary nhận model từ nhiều nguồn; kiểm soát batch để serializer không tạo N+1.

> [!NOTE]
> `loadMissing()` hữu ích ở serializer dùng chung, nhưng vẫn cần preload ở query boundary nếu muốn tránh nhiều batch query cho một Collection model.

| `API` | Object / kết quả | Side effect và giới hạn |
| `---` | --- | --- |
| `with('author')` | Eloquent Builder → models có relation loaded | Thường thêm query theo nhóm; dùng để tránh N+1. Không tải mọi quan hệ vô hạn |
| `withCount('comments')` | Eloquent Builder → models có `{relation}_count` | Aggregate trong SQL; không trả collection comments |
| `$user->posts()` | Relation/Builder | Chưa tự tải collection; thêm điều kiện hoặc gọi terminal |
| `$user->posts` | Model property, relation result | Lazy-load nếu chưa loaded; có thể query ngầm |
| `loadMissing('author')` | Model/Collection đã có | Chỉ tải relation chưa loaded; phù hợp sau khi có model |

## Khi dùng

Dùng ở boundary nhận model từ nhiều nguồn; kiểm soát batch để serializer không tạo N+1.

## Khi không dùng

> [!NOTE] > `loadMissing()` hữu ích ở serializer dùng chung, nhưng vẫn cần preload ở query boundary nếu muốn tránh nhiều batch query cho một Collection model. | `API` | Object / kết quả | Side effect và giới hạn | | `---` | --- | --- | | `with('author')` | Eloquent Builder → models có relation loaded | Thường thêm query theo nhóm; dùng để tránh N+1.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Scalar `OrFail` và callback fallback / Eager loading và quan hệ**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
