---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-connection-olap
title: Connection::olap()
summary: "Tra cứu Connection::olap(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, connection-olap, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models]
updated: 2026-12-02
---
# Connection::olap()

## Bản chất

`Connection::olap()` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **Cache TTL và scheduler coordination / Vitess OLAP**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$totals = DB::connection('mysql')->olap(
    fn ($connection) => $connection->table('orders')
        ->selectRaw('customer_id, SUM(total) AS total')
        ->groupBy('customer_id')
        ->get(),
);
// Output: collection aggregate; workload context được khôi phục sau callback, kể cả khi callback throw.
```

**Bản chất.** `olap()` chạy callback dưới OLAP workload context của connection hỗ trợ Vitess/PlanetScale rồi khôi phục context OLTP. Callback vẫn trả dữ liệu theo query builder; API không tự rewrite SQL hoặc tối ưu aggregate.

**Khi dùng.** Dùng cho báo cáo/aggregate thực sự cần semantics OLAP của topology. Tách khỏi request latency-sensitive khi có thể, giới hạn scan và đo execution plan trên topology production.

> [!IMPORTANT]
> `olap()` không phải read-replica switch. Verify engine hỗ trợ, transaction/read-after-write expectation và chi phí scan; trên connection không hỗ trợ, behavior phải được kiểm tra thay vì suy luận từ sample.

## Khi dùng

Dùng cho báo cáo/aggregate thực sự cần semantics OLAP của topology. Tách khỏi request latency-sensitive khi có thể, giới hạn scan và đo execution plan trên topology production.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [model()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model)
- [modelOrFail()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail)
- [models()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md`.
- Bài nguồn: **Các API Laravel 13 ít được chú ý**; context: **Cache TTL và scheduler coordination / Vitess OLAP**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
