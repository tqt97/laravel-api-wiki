---
id: catalog-17-api-representations-resources-json-api-and-contracts-resource-collection
title: Resource::collection()
summary: "Tra cứu Resource::collection(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / API Representations
language: PHP
source: Laravel Framework 13.x / api-catalog/17-api-representations/resources-json-api-and-contracts.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, api-representations, resource-collection]
related: [catalog-17-api-representations-resources-json-api-and-contracts-jsonresource-make, catalog-17-api-representations-resources-json-api-and-contracts-toarray, catalog-17-api-representations-resources-json-api-and-contracts-when]
updated: 2026-12-02
---
# Resource::collection()

## Bản chất

`Resource::collection()` là API được tách riêng từ bài **Resources, JSON:API và contract evolution**. Context nguồn: **Mô hình representation / Tạo resource và collection**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$orders = Order::query()
    ->where('tenant_id', $tenantId)
    ->latest('id')
    ->paginate(20);

return OrderResource::collection($orders);
// Output: collection representation; paginator có thể thêm links/meta pagination theo response contract.
```

**Bản chất.** `collection()` serialize nhiều model và giữ semantics của collection/paginator. Nó không biến query thành pagination; query layer vẫn phải chọn `paginate`, `simplePaginate` hoặc `cursorPaginate` phù hợp.

**Khi dùng.** Dùng resource collection cho list endpoint. Với paginator, cố định page size tối đa, thứ tự ổn định và schema của `links/meta`; đừng để client truyền `per_page` không giới hạn.

> [!IMPORTANT]
> Single resource, plain collection và paginator có envelope khác nhau. Contract test phải kiểm tra đúng loại response mà client nhận.

> [!NOTE]
> Khi kiểm tra, chạy cùng resource với plain `Collection` và paginator phải cho thấy khác biệt envelope/links đúng thiết kế; không dùng một snapshot cho cả ba trường hợp.

## Khi dùng

Dùng resource collection cho list endpoint. Với paginator, cố định page size tối đa, thứ tự ổn định và schema của `links/meta`; đừng để client truyền `per_page` không giới hạn.

## Khi không dùng

> [!NOTE] > Khi kiểm tra, chạy cùng resource với plain `Collection` và paginator phải cho thấy khác biệt envelope/links đúng thiết kế; không dùng một snapshot cho cả ba trường hợp.

## API liên quan

- [JsonResource::make()](./catalog-17-api-representations-resources-json-api-and-contracts-jsonresource-make)
- [toArray()](./catalog-17-api-representations-resources-json-api-and-contracts-toarray)
- [when()](./catalog-17-api-representations-resources-json-api-and-contracts-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/17-api-representations/resources-json-api-and-contracts.md`.
- Bài nguồn: **Resources, JSON:API và contract evolution**; context: **Mô hình representation / Tạo resource và collection**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
