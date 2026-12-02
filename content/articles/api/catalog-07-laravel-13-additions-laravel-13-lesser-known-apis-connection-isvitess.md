---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-connection-isvitess
title: Connection::isVitess()
summary: "Tra cứu Connection::isVitess(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, connection-isvitess, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models]
updated: 2026-12-02
---
# Connection::isVitess()

## Bản chất

`Connection::isVitess()` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **Cache TTL và scheduler coordination / Vitess OLAP**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$usesVitess = DB::connection('mysql')->isVitess();
// Output: bool cho biết connection nhận diện được topology/driver Vitess.
```

**Bản chất.** `isVitess()` là capability check trên connection. Nó không phải health check, không chứng minh query dùng replica nào và không đo execution plan.

**Khi dùng.** Dùng để chọn nhánh hỗ trợ riêng cho Vitess như `olap()` hoặc guard feature theo topology. Không dùng bool này để suy luận query luôn nhanh, consistent hoặc rẻ.

> [!NOTE]
> Test cần connection/driver mục tiêu và assert behavior của nhánh Vitess. Mock trả `true` chỉ kiểm tra branch; không chứng minh routing, transaction semantics hay schema compatibility.

## Khi dùng

Dùng để chọn nhánh hỗ trợ riêng cho Vitess như `olap()` hoặc guard feature theo topology. Không dùng bool này để suy luận query luôn nhanh, consistent hoặc rẻ.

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
