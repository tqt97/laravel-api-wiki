---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-dumprawsql
title: ->dumpRawSql()
summary: "Tra cứu ->dumpRawSql(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, dumprawsql]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# ->dumpRawSql()

## Bản chất

`->dumpRawSql()` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **Chuyển file giữa disks / Database observability APIs**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
User::query()->where('active', true)->dumpRawSql();
// Output: in SQL đã thay binding để debug; không dùng output này làm log production.
```

**Bản chất.** `dumpRawSql()` render SQL với bindings để debug tại call site; output không phải execution proof và có thể chứa secret/PII.

**Khi dùng.** Dùng local để đọc SQL sau binding; không ghi raw SQL chứa PII vào production log.

> [!WARNING]
> `dumpRawSql()` chỉ render câu SQL để quan sát, không chạy câu lệnh và không chứng minh query plan. Binding có thể chứa secret/PII; chỉ dùng trong môi trường được kiểm soát.


| `API` | Trigger | Dùng để |
| `---` | --- | --- |
| `DB::listen($callback)` | Mỗi query đã chạy | Đếm query, đo latency, phát trace event; tránh log binding nhạy cảm |
| `DB::whenQueryingForLongerThan($ms, $callback)` | Tổng query time connection/request vượt ngưỡng | Phát hiện cumulative DB time cao; handler nhận connection và query event |
| `DB::whenTransactionRunsLongerThan($ms, $callback)` | Transaction vượt duration | Tìm transaction giữ lock lâu; callback nhận connection/event/duration theo API hiện hành |
| `DB::connection()->totalQueryDuration()` | Đọc bộ đếm duration | Gắn metric/test diagnostic, reset đúng lifecycle |
| `Connection::isVitess()` / `olap($callback)` (Laravel 13) | Nhận diện Vitess/PlanetScale và chạy callback dưới OLAP workload | Chỉ đổi workload trên Vitess; khôi phục OLTP sau callback kể cả exception; không phải replica/query optimizer |
| `Model::preventLazyLoading()` | Relation lazy-load ngoài ý muốn | Phát hiện N+1 ở dev/test; production policy có thể khác |
| `->dumpRawSql()` / `->ddRawSql()` | Builder trước khi thực thi hoặc debug theo method | Dễ đọc SQL + binding; chỉ local vì statement có thể chứa PII/secret |


Ví dụ tránh log `$event->bindings` mặc định. Cần biết query nào chậm thì dùng secure tracing/obfuscation hoặc fingerprint; lưu ý một query nhanh nhiều lần vẫn có thể gây cumulative latency.

Theo dõi thời gian query không cho biết connection pool đã gần cạn. `php artisan db:monitor --databases=mysql,pgsql --max=100` phát `DatabaseBusy` khi số connection vượt ngưỡng; lên lịch chạy định kỳ và đăng ký listener/alert cho event. Ngưỡng phải dựa trên giới hạn DB/proxy và số worker thực tế, vì event chỉ phát hiện áp lực connection chứ không xử lý nguyên nhân. `db:show`/`db:table` hữu ích để chẩn đoán thủ công; tránh `--counts` trên bảng lớn nếu chi phí đếm row đáng kể.

## Khi dùng

Dùng local để đọc SQL sau binding; không ghi raw SQL chứa PII vào production log.

## Khi không dùng

```php User::query()->where('active', true)->dumpRawSql(); // Output: in SQL đã thay binding để debug; không dùng output này làm log production. | `API` | Trigger | Dùng để | | `---` | --- | --- | | `DB::listen($callback)` | Mỗi query đã chạy | Đếm query, đo latency, phát trace event; tránh log binding nhạy cảm | | `DB::whenQueryingForLongerThan($ms, $callback)` | Tổng query time connection/request vượt ngưỡng | Phát hiện cumulative DB time cao; handler nhận connection và query event | | `DB::whenTransactionRunsLongerThan($ms, $callback)` | Transaction vượt duration | Tìm transaction giữ lock lâu; callback nhận connection/event/duration theo API hiện hành | | `DB::connection()->totalQueryDuration()` | Đọc bộ đếm duration | Gắn metric/test diagnostic, reset đúng lifecycle | | `Connection::isVitess()` / `olap($callback)` (Laravel 13) | Nhận diện Vitess/PlanetScale và chạy callback dưới OLAP workload | Chỉ đổi workload trên Vitess; khôi phục OLTP sau callback kể cả exception; không phải replica/query optimizer | | `Model::preventLazyLoading()` | Relation lazy-load ngoài ý muốn | Phát hiện N+1 ở dev/test; production policy có thể khác | | `->dumpRawSql()` / `->ddRawSql()` | Builder trước khi thực thi hoặc debug theo method | Dễ đọc SQL + binding; chỉ local vì statement có thể chứa PII/secret | Ví dụ tránh log `$event->bindings` mặc định.

## API liên quan

- [new UserResource($model)](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model)
- [toArray()](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray)
- [Resource::collection($models)](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md`.
- Bài nguồn: **Resource, Filesystem và chẩn đoán truy vấn**; context: **Chuyển file giữa disks / Database observability APIs**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
