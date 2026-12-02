---
id: catalog-04-content-presentation-image-manipulation-storepublicly
title: storePublicly(...)
summary: "Tra cứu storePublicly(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, storepublicly]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# storePublicly(...)

## Bản chất

`storePublicly(...)` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Transformations và crop semantics / Encode, quality và storage**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$path = $image->toWebp()->quality(82)->storePublicly(
    path: 'thumbnails',
    disk: 'public',
);
// Output: file được ghi với visibility public và trả storage key; đây mới là bằng chứng persistence, không phải encode riêng lẻ.
```

**Bản chất.** `storePublicly()` materialize image, ghi bytes vào disk và yêu cầu visibility public. Đây là storage side effect tách biệt với transformation; nó không tự tạo transaction chung với việc ghi metadata vào database hoặc invalidate CDN.

**Khi dùng.** Dùng cho asset thực sự public, không chứa PII/secret và có cache policy phù hợp. Media private nên dùng private disk rồi cấp URL có authorization/expiry; job retry cần key/version/idempotency strategy rõ ràng.

> [!WARNING]
> Khi kiểm tra, retry cùng source/version không tạo variant rác hoặc ghi DB trỏ tới file chưa tồn tại; khi DB commit thất bại phải có cleanup/reconciliation. Không dùng visibility public để thay thế authorization ở application layer.

## Khi dùng

Dùng cho asset thực sự public, không chứa PII/secret và có cache policy phù hợp. Media private nên dùng private disk rồi cấp URL có authorization/expiry; job retry cần key/version/idempotency strategy rõ ràng.

## Khi không dùng

Không dùng visibility public để thay thế authorization ở application layer.

## API liên quan

- [Image::fromStorage(...)](./catalog-04-content-presentation-image-manipulation-image-fromstorage)
- [Image::fromUrl(...)](./catalog-04-content-presentation-image-manipulation-image-fromurl)
- [Image::read(...)](./catalog-04-content-presentation-image-manipulation-image-read)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/image-manipulation.md`.
- Bài nguồn: **Image manipulation API**; context: **Transformations và crop semantics / Encode, quality và storage**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
