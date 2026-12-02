---
id: catalog-01-eloquent-database-eloquent-query-and-write-usingwritepdo
title: usingWritePdo()
summary: "Tra cứu usingWritePdo(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, usingwritepdo]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# usingWritePdo()

## Bản chất

`usingWritePdo()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Short-hand điều kiện của Builder / Đọc sau khi ghi khi dùng read replica**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$user = User::query()
    ->whereKey($userId)
    ->usingWritePdo()
    ->first();
// Output: query đọc được gửi qua write PDO của connection; chỉ áp dụng cho query này.
```

**Bản chất.** `usingWritePdo()` buộc Builder dùng write connection thay vì read PDO để tránh stale read trong critical read. Nó không đồng bộ replica và không tạo consistency guarantee cho request khác.

**Khi dùng.** Dùng cho read-after-write nhỏ cần thấy dữ liệu primary; dùng sticky/middleware nếu cần policy rộng theo request/session, nhưng phải chấp nhận tải primary tăng.

> [!IMPORTANT]
> Test phải kiểm tra query thực sự đi qua write connection trong topology read/write split. Gọi method này trên local một connection không chứng minh behavior production.


- `usingWritePdo()` tạm buộc Builder hiện tại đi qua write PDO thay vì read PDO. Dùng cho một critical read nhỏ; nó không tạo consistency guarantee cho request hoặc client khác.
- `PreventStaleDatabaseReads` middleware giữ reads của session trên write connection trong cửa sổ ngắn sau write (mặc định 2 giây); cần chạy sau `StartSession`, chỉ theo dõi default connection/session. Hữu ích cho web UX sau POST, nhưng tăng tải primary.
- `sticky` connection option dính reads sang write connection sau write trong request lifecycle; behavior rộng hơn, cân nhắc worker/session lifecycle.
- Không API nào làm replica tuyến tính nhất quán giữa nhiều request/client; nghiệp vụ cần consistency mạnh vẫn phải đọc primary hoặc thiết kế token/version semantics.


`Connection::withoutAffectingStickiness(fn () => ...)` thực hiện write phụ (ví dụ heartbeat/audit không cần primary read pin) mà không làm sticky state của các read tiếp theo đổi theo write đó.

## Khi dùng

Dùng cho read-after-write nhỏ cần thấy dữ liệu primary; dùng sticky/middleware nếu cần policy rộng theo request/session, nhưng phải chấp nhận tải primary tăng.

## Khi không dùng

``` **Bản chất.** `usingWritePdo()` buộc Builder dùng write connection thay vì read PDO để tránh stale read trong critical read.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Short-hand điều kiện của Builder / Đọc sau khi ghi khi dùng read replica**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
