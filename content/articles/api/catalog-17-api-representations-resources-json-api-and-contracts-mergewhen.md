---
id: catalog-17-api-representations-resources-json-api-and-contracts-mergewhen
title: mergeWhen()
summary: "Tra cứu mergeWhen(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / API Representations
language: PHP
source: Laravel Framework 13.x / api-catalog/17-api-representations/resources-json-api-and-contracts.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, api-representations, mergewhen]
related: [catalog-17-api-representations-resources-json-api-and-contracts-jsonresource-make, catalog-17-api-representations-resources-json-api-and-contracts-resource-collection, catalog-17-api-representations-resources-json-api-and-contracts-toarray]
updated: 2026-12-02
---
# mergeWhen()

## Bản chất

`mergeWhen()` là API được tách riêng từ bài **Resources, JSON:API và contract evolution**. Context nguồn: **Tạo resource và collection / Conditional fields và relationships**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return [
    'id' => (string) $this->id,
    $this->mergeWhen($request->user()?->isAdmin(), [
        'internal_code' => $this->internal_code,
        'risk_level' => $this->risk_level,
    ]),
];
// Output: cả fragment admin được thêm hoặc bỏ nguyên khối; field public không bị trộn ngẫu nhiên.
```

**Bản chất.** `mergeWhen()` đưa nhiều key vào cùng một representation khi condition đúng. Nó phù hợp với fragment có schema liên quan, nhưng làm contract khó đọc nếu fragment chứa key trùng hoặc logic authorization phân tán.

**Khi dùng.** Group field theo capability/role có tên rõ và test cả hai nhánh. Tránh numeric keys và tránh nhiều `mergeWhen()` chồng nhau khiến thứ tự/ghi đè key không thể đoán.

> [!WARNING]
> Nếu hai fragment cùng chứa một key, thứ tự merge có thể che khuất dữ liệu mà không báo lỗi. Mỗi capability fragment cần key namespace hoặc test collision rõ ràng.

## Khi dùng

Group field theo capability/role có tên rõ và test cả hai nhánh. Tránh numeric keys và tránh nhiều `mergeWhen()` chồng nhau khiến thứ tự/ghi đè key không thể đoán.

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
