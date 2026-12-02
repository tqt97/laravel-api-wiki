---
id: catalog-01-eloquent-database-eloquent-query-and-write-db-transaction
title: DB::transaction()
summary: "Tra cứu DB::transaction(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, db-transaction]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# DB::transaction()

## Bản chất

`DB::transaction()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **`createOrFail()` — đính chính tên hàm / `DB::transaction()`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$order = DB::transaction(function () use ($payload): Order {
    $order = Order::create($payload);
    $order->items()->createMany($payload['items']);
    return $order;
}, attempts: 3);
// Output: commit khi closure thành công; deadlock có thể khiến closure chạy lại.
```

**Bản chất.** Transaction gom các query trên cùng connection thành một đơn vị commit/rollback. Nếu closure ném exception, Laravel rollback rồi ném tiếp; nếu thành công, Laravel commit.

**Khi dùng.** Closure rollback khi ném lỗi; retry có thể chạy lại toàn bộ closure.

> [!WARNING]
> `attempts: 3` có thể chạy lại toàn bộ closure sau deadlock/serialization failure. Không gọi payment, gửi email hoặc ghi file không idempotent bên trong; ghi intent vào DB rồi xử lý sau commit.



Transaction gom các query trên cùng connection thành một đơn vị commit/rollback. Nếu closure ném exception, Laravel rollback rồi ném tiếp; nếu thành công, Laravel commit. `attempts` là tổng số lần chạy transaction tối đa, gồm lần đầu; `attempts: 3` cho tối đa hai lần chạy lại nếu deadlock:


Các lưu ý vận hành:

- Callback có thể chạy lại từ đầu khi retry. Không gửi email, gọi payment provider, ghi file hay phát side effect không idempotent bên trong; ghi intent/outbox trong DB rồi xử lý sau commit.
- Đưa queue job ra sau commit bằng `$job->afterCommit()` hoặc cấu hình connection `after_commit`; job được dispatch trong transaction sẽ không chạy trước khi dữ liệu commit và bị bỏ nếu transaction rollback. Đây không phải bảo đảm delivery exactly-once.
- `DB::afterCommit($callback)` đăng ký callback theo transaction hiện hành; `DB::afterRollBack($callback)` dành cho cleanup khi rollback. Đặt đăng ký bên trong closure transaction. Callback sau commit chạy sau khi DB đã commit nên nếu callback lỗi, dữ liệu không tự rollback; cần outbox để bảo đảm delivery.
- Model PHP đã bị mutate bên trong closure vẫn có thể giữ attribute mới sau rollback; rollback chỉ phục hồi database. Không dùng instance đó như thể phản ánh DB hiện tại—reload bằng `fresh()`/`refresh()` hoặc bỏ instance.
- Nested `DB::transaction()` trên cùng connection tham gia transaction scope bên ngoài; transaction lồng không phải commit độc lập. Savepoint/rollback behavior cụ thể phụ thuộc driver.
- Một transaction chỉ bảo vệ connection của nó. Hai database connection không trở thành atomic chỉ vì cùng nằm trong closure; cần outbox/saga hoặc cơ chế phân tán phù hợp.
- Đảm bảo model tham gia dùng đúng connection đang mở transaction. Model khai báo `$connection` riêng hoặc relation trỏ DB khác sẽ không tự được enlist vào transaction này.
- Giữ transaction ngắn: không chờ HTTP/queue hoặc làm file I/O trong lúc giữ row locks. Dùng unique constraint, isolation level hay `lockForUpdate()` theo invariant; transaction đơn thuần không loại bỏ race condition.

Với orchestration thủ công, `DB::beginTransaction()`, `commit()` và `rollBack()` hữu ích khi cần điều khiển ranh giới thấp hơn, nhưng phải đảm bảo rollback trên mọi nhánh lỗi. Closure `transaction()` thường dễ đọc và an toàn hơn.

## Khi dùng

Closure rollback khi ném lỗi; retry có thể chạy lại toàn bộ closure.

## Khi không dùng

Không dùng instance đó như thể phản ánh DB hiện tại—reload bằng `fresh()`/`refresh()` hoặc bỏ instance.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **`createOrFail()` — đính chính tên hàm / `DB::transaction()`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
