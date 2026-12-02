---
id: catalog-17-api-representations-resources-json-api-and-contracts-with
title: with()
summary: "Tra cứu with(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / API Representations
language: PHP
source: Laravel Framework 13.x / api-catalog/17-api-representations/resources-json-api-and-contracts.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, api-representations, with]
related: [catalog-17-api-representations-resources-json-api-and-contracts-jsonresource-make, catalog-17-api-representations-resources-json-api-and-contracts-resource-collection, catalog-17-api-representations-resources-json-api-and-contracts-toarray]
updated: 2026-12-02
---
# with()

## Bản chất

`with()` là API được tách riêng từ bài **Resources, JSON:API và contract evolution**. Context nguồn: **Conditional fields và relationships / Response envelope và pagination**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class OrderResource extends JsonResource
{
    public function with(Request $request): array
    {
        return [
            'meta' => [
                'schema' => 'orders.v1',
            ],
        ];
    }
}
// Output: mỗi response của resource có top-level metadata theo resource contract.
```

**Bản chất.** `with()` định nghĩa thêm top-level data khi resource được trả về. Đây là resource-level default, khác `additional()` là metadata được thêm tại call site.

**Khi dùng.** Dùng metadata bất biến của resource contract. Dùng `additional()` cho context cụ thể của request như request ID hoặc links đã tính; tránh để `with()` truy vấn DB hoặc thực hiện side effect.

> [!IMPORTANT]
> `with()` và `additional()` có thể cùng ghi một top-level key. Chọn một owner cho `meta`/`links`; contract test phải phát hiện overwrite thay vì chấp nhận kết quả phụ thuộc thứ tự.

## Khi dùng

Dùng metadata bất biến của resource contract. Dùng `additional()` cho context cụ thể của request như request ID hoặc links đã tính; tránh để `with()` truy vấn DB hoặc thực hiện side effect.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
