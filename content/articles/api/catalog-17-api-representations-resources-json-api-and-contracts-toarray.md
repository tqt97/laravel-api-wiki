---
id: catalog-17-api-representations-resources-json-api-and-contracts-toarray
title: toArray()
summary: "Tra cứu toArray(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / API Representations
language: PHP
source: Laravel Framework 13.x / api-catalog/17-api-representations/resources-json-api-and-contracts.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, api-representations, toarray]
related: [catalog-17-api-representations-resources-json-api-and-contracts-jsonresource-make, catalog-17-api-representations-resources-json-api-and-contracts-resource-collection, catalog-17-api-representations-resources-json-api-and-contracts-when]
updated: 2026-12-02
---
# toArray()

## Bản chất

`toArray()` là API được tách riêng từ bài **Resources, JSON:API và contract evolution**. Context nguồn: **Mô hình representation / Tạo resource và collection**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class OrderResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => (string) $this->resource->getKey(),
            'status' => $this->resource->status->value,
            'total_minor' => (int) $this->resource->total_minor,
            'created_at' => $this->resource->created_at?->toIso8601String(),
        ];
    }
}
// Output: representation có field/type/format rõ; field không nằm trong allowlist không xuất hiện.
```

**Bản chất.** `toArray()` là schema mapping từ resource input sang output array. Tên field, nullability, numeric/string type, enum representation và date format đều là public contract.

**Khi dùng.** Map money bằng minor unit hoặc decimal contract đã thống nhất; dùng string cho identifier nếu client có thể vượt giới hạn integer; serialize enum theo value ổn định. Không gọi query mới trong `toArray()`.

**Không nên dùng.** Không trả trực tiếp `$this->resource->toArray()` nếu model có field nội bộ hoặc relation lazy-load. Không dùng resource để thay đổi database state.

> [!IMPORTANT]
> Khi kiểm tra, thêm một column nhạy cảm vào model không được tự xuất hiện trong JSON; nếu output đổi chỉ vì migration/model thay đổi thì allowlist đang bị phá vỡ.

## Khi dùng

Map money bằng minor unit hoặc decimal contract đã thống nhất; dùng string cho identifier nếu client có thể vượt giới hạn integer; serialize enum theo value ổn định. Không gọi query mới trong `toArray()`.

## Khi không dùng

**Không nên dùng.** Không trả trực tiếp `$this->resource->toArray()` nếu model có field nội bộ hoặc relation lazy-load. Không dùng resource để thay đổi database state.

## API liên quan

- [JsonResource::make()](./catalog-17-api-representations-resources-json-api-and-contracts-jsonresource-make)
- [Resource::collection()](./catalog-17-api-representations-resources-json-api-and-contracts-resource-collection)
- [when()](./catalog-17-api-representations-resources-json-api-and-contracts-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/17-api-representations/resources-json-api-and-contracts.md`.
- Bài nguồn: **Resources, JSON:API và contract evolution**; context: **Mô hình representation / Tạo resource và collection**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
