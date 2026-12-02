---
id: catalog-01-eloquent-database-eloquent-query-and-write-db-scalar
title: DB::scalar()
summary: "Tra cứu DB::scalar(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, db-scalar]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# DB::scalar()

## Bản chất

`DB::scalar()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Query Builder nâng cao: lateral join, JSON và full-text / Scalar reads, aggregates và bulk lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$count = DB::scalar('select count(*) from users where tenant_id = ?', [$tenantId]);
// Output: scalar count từ database; caller chịu trách nhiệm cast/semantics.
```

**Bản chất.** `DB::scalar()` trả về một giá trị đơn từ SQL trên connection hiện tại, không có Eloquent hydration, cast model hay global scope. Contract kiểu dữ liệu thuộc về câu SQL và caller.

**Khi dùng.** Dùng cho aggregate/raw scalar từ connection; cast và quyền truy cập phải được kiểm soát ở caller.


| `API` | Kết quả | Khi phù hợp / giới hạn |
| `---` | --- | --- |
| `exists()` / `doesntExist()` | `bool` | Chỉ cần biết có hàng; không hydrate Model |
| `value('column')` | scalar hoặc `null` | Đọc một cột của hàng đầu tiên; đặt điều kiện/thứ tự rõ nếu nhiều hàng |
| `pluck('column')` | Collection các giá trị | Chỉ lấy cột cần thiết; không trả Model đầy đủ |
| `count`, `sum`, `avg`, `min`, `max` | scalar aggregate | Tính trong database thay vì tải hết dữ liệu |
| `update([...])` trên Builder | số hàng bị ảnh hưởng | Bulk SQL; không chạy model events cho từng model |
| `delete()` trên Builder | số hàng bị ảnh hưởng | Bulk delete; xem soft delete/global scopes và không trông chờ observer từng model |
| `$model->save()` / `$model->delete()` | Model/bool tùy API | Đi qua lifecycle của instance và model events |

Các API bulk chỉ bảo đảm một statement SQL theo predicate; chúng không tự phát side effect của từng model. Khi invariant phụ thuộc đồng thời, dùng unique/foreign-key constraint hoặc transaction/lock thay vì ghép một pre-check boolean với write kế tiếp.

> [!NOTE]
> `DB::scalar()` trả scalar từ connection hiện tại; binding chỉ dành cho value, không ghép identifier từ input.

## Khi dùng

Dùng cho aggregate/raw scalar từ connection; cast và quyền truy cập phải được kiểm soát ở caller.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Query Builder nâng cao: lateral join, JSON và full-text / Scalar reads, aggregates và bulk lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
