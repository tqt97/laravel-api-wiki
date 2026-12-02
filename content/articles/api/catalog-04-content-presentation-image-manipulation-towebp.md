---
id: catalog-04-content-presentation-image-manipulation-towebp
title: toWebp()
summary: "Tra cứu toWebp(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, towebp]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# toWebp()

## Bản chất

`toWebp()` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Transformations và crop semantics / Encode, quality và storage**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$webp = $image->toWebp();
$bytes = $webp->toBytes();
// Output: image được materialize thành bytes WebP; chưa có file nào được ghi vào storage.
```

**Bản chất.** `toWebp()` chọn WebP encoder cho image pipeline và trả về image instance đã đổi format. API này chỉ quyết định representation; nó chưa quyết định quality, storage visibility hay URL phân phối.

**Khi dùng.** Dùng khi client/browser target hỗ trợ WebP hoặc application có fallback rõ ràng. Nếu cần giữ alpha, animation hoặc color profile, phải kiểm tra driver/codec cụ thể thay vì coi mọi input đều chuyển đổi losslessly.

> [!NOTE]
> Khi kiểm tra, MIME/extension của bytes cuối là WebP và output chỉ được encode khi pipeline materialize (`toBytes`, `store`, response...). `toWebp()` không chứng minh output đã được lưu thành công và không nên được dùng để bỏ qua kiểm tra browser compatibility.

## Khi dùng

Dùng khi client/browser target hỗ trợ WebP hoặc application có fallback rõ ràng. Nếu cần giữ alpha, animation hoặc color profile, phải kiểm tra driver/codec cụ thể thay vì coi mọi input đều chuyển đổi losslessly.

## Khi không dùng

`toWebp()` không chứng minh output đã được lưu thành công và không nên được dùng để bỏ qua kiểm tra browser compatibility.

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
