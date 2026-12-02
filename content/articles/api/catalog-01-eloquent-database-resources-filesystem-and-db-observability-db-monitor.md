---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-db-monitor
title: db:monitor
summary: "Tra cứu db:monitor: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, db-monitor]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# db:monitor

## Bản chất

`db:monitor` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **Chuyển file giữa disks / Database observability APIs**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```bash
php artisan db:monitor --databases=mysql,pgsql --max=100
# Output: framework kiểm tra connection count và phát DatabaseBusy khi database vượt ngưỡng.
```

**Bản chất.** `db:monitor` là command kiểm tra áp lực connection theo lịch; nó phát event/telemetry khi vượt `--max`, không tự đóng connection, scale worker hoặc sửa nguyên nhân pool exhaustion.

**Khi dùng.** Dùng với scheduler/alerting để phát hiện sớm pool pressure; cấu hình ngưỡng theo giới hạn database/proxy và tổng worker thực tế.

> [!WARNING]
> `DatabaseBusy` là tín hiệu vượt ngưỡng tại thời điểm kiểm tra, không phải bằng chứng request nào gây ra sự cố. Ghép event với connection metrics, worker count và query/lock telemetry trước khi scale hoặc kill process.

`whenQueryingForLongerThan` theo dõi tổng thời gian query, không tự cho biết nguyên nhân query plan/index. Ghép với slow query logs, `EXPLAIN`, cardinality, lock waits và route/request trace. `preventLazyLoading` phát hiện một lớp N+1; không thay query-count budget hay profiling.

Với Vitess/PlanetScale, gom analytical query vào callback `olap()` để framework chuyển workload ở cả read/write connections rồi khôi phục trạng thái ban đầu. API này không đổi sang replica; ordinary MySQL chạy callback không đổi workload. Tránh trộn OLAP query nặng vào request latency-sensitive.

> [!NOTE]
> Raw SQL output có thể chứa secret/PII; chỉ dùng debug local và không copy vào log production.

## Khi dùng

Dùng với scheduler/alerting để phát hiện sớm pool pressure; cấu hình ngưỡng theo giới hạn database/proxy và tổng worker thực tế.

## Khi không dùng

Tránh trộn OLAP query nặng vào request latency-sensitive.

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
