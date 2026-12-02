---
id: catalog-17-api-representations-resources-json-api-and-contracts-whencounted
title: whenCounted()
summary: "Tra cứu whenCounted(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / API Representations
language: PHP
source: Laravel Framework 13.x / api-catalog/17-api-representations/resources-json-api-and-contracts.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, api-representations, whencounted]
related: [catalog-17-api-representations-resources-json-api-and-contracts-jsonresource-make, catalog-17-api-representations-resources-json-api-and-contracts-resource-collection, catalog-17-api-representations-resources-json-api-and-contracts-toarray]
updated: 2026-12-02
---
# whenCounted()

## Bản chất

`whenCounted()` là API được tách riêng từ bài **Resources, JSON:API và contract evolution**. Context nguồn: **Tạo resource và collection / Conditional fields và relationships**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$orders = Customer::query()
    ->withCount('orders')
    ->paginate(20);

return CustomerResource::collection($orders);

// Trong resource:
'orders_count' => $this->whenCounted('orders'),
// Output: orders_count chỉ xuất hiện khi aggregate đã được load ở query layer.
```

**Bản chất.** `whenCounted()` serialize attribute count do `withCount()`/load count tạo ra. Nó không tự đếm và không làm rõ count scope nếu query không đặt scope.

**Khi dùng.** Đặt tên aggregate và filter rõ, ví dụ count chỉ tính active orders. Nếu client cần nhiều aggregate khác nhau, version field hoặc tách endpoint để tránh đổi nghĩa của cùng một key.

> [!IMPORTANT]
> `orders_count` và `visible_orders_count` không được dùng chung một key. Khi kiểm tra, count trong JSON phải khớp đúng scope query, không chỉ khớp tổng số record trong fixture.

## Khi dùng

Đặt tên aggregate và filter rõ, ví dụ count chỉ tính active orders. Nếu client cần nhiều aggregate khác nhau, version field hoặc tách endpoint để tránh đổi nghĩa của cùng một key.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [JsonResource::make()](./catalog-17-api-representations-resources-json-api-and-contracts-jsonresource-make)
- [Resource::collection()](./catalog-17-api-representations-resources-json-api-and-contracts-resource-collection)
- [toArray()](./catalog-17-api-representations-resources-json-api-and-contracts-toarray)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/17-api-representations/resources-json-api-and-contracts.md`.
- Bài nguồn: **Resources, JSON:API và contract evolution**; context: **Tạo resource và collection / Conditional fields và relationships**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
