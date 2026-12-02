---
id: catalog-17-api-representations-resources-json-api-and-contracts-additional
title: additional()
summary: "Tra cứu additional(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / API Representations
language: PHP
source: Laravel Framework 13.x / api-catalog/17-api-representations/resources-json-api-and-contracts.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, api-representations, additional]
related: [catalog-17-api-representations-resources-json-api-and-contracts-jsonresource-make, catalog-17-api-representations-resources-json-api-and-contracts-resource-collection, catalog-17-api-representations-resources-json-api-and-contracts-toarray]
updated: 2026-12-02
---
# additional()

## Bản chất

`additional()` là API được tách riêng từ bài **Resources, JSON:API và contract evolution**. Context nguồn: **Conditional fields và relationships / Response envelope và pagination**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return OrderResource::collection($orders)
    ->additional([
        'meta' => [
            'request_id' => (string) $requestId,
            'schema' => 'orders.v1',
        ],
    ]);

// Output: top-level meta được thêm vào resource response mà không trộn vào từng order.
```

**Bản chất.** `additional()` gắn top-level data/meta/links vào resource response. Nó khác field trong `toArray()` và không nên dùng để trả dữ liệu phụ thuộc từng item.

**Khi dùng.** Dùng cho request ID, schema identifier, links hoặc metadata áp dụng cho toàn response. Giữ key ổn định; không thay đổi shape meta theo role mà không có contract/version rõ.

> [!NOTE]
> Khi kiểm tra, `request_id` phải xuất hiện đúng một lần ở top-level và không lặp trong từng item; client không nên phải dò metadata trong mảng `data`.

## Khi dùng

Dùng cho request ID, schema identifier, links hoặc metadata áp dụng cho toàn response. Giữ key ổn định; không thay đổi shape meta theo role mà không có contract/version rõ.

## Khi không dùng

Nó khác field trong `toArray()` và không nên dùng để trả dữ liệu phụ thuộc từng item. > [!NOTE] > Khi kiểm tra, `request_id` phải xuất hiện đúng một lần ở top-level và không lặp trong từng item; client không nên phải dò metadata trong mảng `data`.

## API liên quan

- [JsonResource::make()](./catalog-17-api-representations-resources-json-api-and-contracts-jsonresource-make)
- [Resource::collection()](./catalog-17-api-representations-resources-json-api-and-contracts-resource-collection)
- [toArray()](./catalog-17-api-representations-resources-json-api-and-contracts-toarray)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/17-api-representations/resources-json-api-and-contracts.md`.
- Bài nguồn: **Resources, JSON:API và contract evolution**; context: **Conditional fields và relationships / Response envelope và pagination**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
