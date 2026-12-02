---
id: catalog-17-api-representations-resources-json-api-and-contracts-whenloaded
title: whenLoaded()
summary: "Tra cứu whenLoaded(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / API Representations
language: PHP
source: Laravel Framework 13.x / api-catalog/17-api-representations/resources-json-api-and-contracts.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, api-representations, whenloaded]
related: [catalog-17-api-representations-resources-json-api-and-contracts-jsonresource-make, catalog-17-api-representations-resources-json-api-and-contracts-resource-collection, catalog-17-api-representations-resources-json-api-and-contracts-toarray]
updated: 2026-12-02
---
# whenLoaded()

## Bản chất

`whenLoaded()` là API được tách riêng từ bài **Resources, JSON:API và contract evolution**. Context nguồn: **Tạo resource và collection / Conditional fields và relationships**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return [
    'id' => (string) $this->id,
    'customer' => CustomerResource::make(
        $this->whenLoaded('customer')
    ),
];

// Output: customer chỉ xuất hiện khi query layer đã eager load relation đó; resource không tự phát query.
```

**Bản chất.** `whenLoaded()` kiểm tra relation đã được load trên model hay chưa. Đây là seam giữa query plan và serializer, giúp tránh lazy-loading ngầm trong vòng lặp.

**Khi dùng.** Query layer phải quyết định include được phép, ví dụ `with('customer:id,name')`, và giữ foreign key cần cho hydration. Nếu relation không loaded, client nhận representation không có field đó; hãy document semantics này hoặc dùng endpoint contract riêng.

> [!WARNING]
> Khi kiểm tra, bật `Model::preventLazyLoading()` trong test và serialize list có relation chưa load; bài test phải không phát sinh query ngầm và field phải absent theo contract.

## Khi dùng

Query layer phải quyết định include được phép, ví dụ `with('customer:id,name')`, và giữ foreign key cần cho hydration. Nếu relation không loaded, client nhận representation không có field đó; hãy document semantics này hoặc dùng endpoint contract riêng.

## Khi không dùng

Đây là seam giữa query plan và serializer, giúp tránh lazy-loading ngầm trong vòng lặp.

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
