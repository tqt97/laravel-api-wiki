---
id: catalog-17-api-representations-resources-json-api-and-contracts-when
title: when()
summary: "Tra cứu when(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / API Representations
language: PHP
source: Laravel Framework 13.x / api-catalog/17-api-representations/resources-json-api-and-contracts.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, api-representations, when]
related: [catalog-17-api-representations-resources-json-api-and-contracts-jsonresource-make, catalog-17-api-representations-resources-json-api-and-contracts-resource-collection, catalog-17-api-representations-resources-json-api-and-contracts-toarray]
updated: 2026-12-02
---
# when()

## Bản chất

`when()` là API được tách riêng từ bài **Resources, JSON:API và contract evolution**. Context nguồn: **Tạo resource và collection / Conditional fields và relationships**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return [
    'id' => (string) $this->id,
    'email' => $this->when(
        $request->user()?->can('viewEmail', $this->resource),
        $this->email,
    ),
];
// Output: key email bị loại khỏi output khi actor không có quyền, thay vì trả null tùy tiện.
```

**Bản chất.** `when()` conditionally includes value trong representation. “Key bị thiếu” và “key có giá trị null” là hai schema semantics khác nhau; client phải được thông báo contract nào được dùng.

**Khi dùng.** Dùng policy/server state làm điều kiện. Nếu điều kiện cần relation hoặc permission query, preload/authorize ở application layer để tránh N+1 trong serializer.

> [!WARNING]
> Không dùng query parameter kiểu `?include_private=1` làm bằng chứng cho phép lộ field.

> [!NOTE]
> Quyết định có field phải tái lập được từ actor, resource và server state. Cùng fixture nhưng đổi `include_private` mà output đổi quyền riêng tư là dấu hiệu contract không an toàn.

## Khi dùng

Dùng policy/server state làm điều kiện. Nếu điều kiện cần relation hoặc permission query, preload/authorize ở application layer để tránh N+1 trong serializer.

## Khi không dùng

> [!WARNING] > Không dùng query parameter kiểu `?include_private=1` làm bằng chứng cho phép lộ field.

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
