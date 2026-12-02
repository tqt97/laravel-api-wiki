---
id: catalog-04-content-presentation-image-manipulation-optimize
title: optimize(...)
summary: "Tra cứu optimize(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, optimize]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# optimize(...)

## Bản chất

`optimize(...)` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Transformations và crop semantics / Encode, quality và storage**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$optimized = $image->optimize(format: 'webp', quality: 78);
$bytes = $optimized->toBytes();
// Output: pipeline chọn format/quality optimization rồi mới materialize bytes.
```

**Bản chất.** `optimize()` là shortcut phối hợp format và quality theo policy của package/driver; nó không phải một chuẩn nén bất biến và có thể thay đổi output khi version hoặc native codec thay đổi.

**Khi dùng.** Dùng khi chấp nhận policy mặc định của package và đã đo trên fixture đại diện. Nếu output là contract cache/hash hoặc cần reproducibility giữa worker, truyền tham số explicit hoặc khóa driver/version thay vì phụ thuộc default.

> [!NOTE]
> Khi kiểm tra, golden fixture có ngưỡng byte-size/visual tolerance và version được ghi nhận; không dùng hash của output optimized làm identity ổn định nếu driver/codec chưa được pin.

## Khi dùng

Dùng khi chấp nhận policy mặc định của package và đã đo trên fixture đại diện. Nếu output là contract cache/hash hoặc cần reproducibility giữa worker, truyền tham số explicit hoặc khóa driver/version thay vì phụ thuộc default.

## Khi không dùng

> [!NOTE] > Khi kiểm tra, golden fixture có ngưỡng byte-size/visual tolerance và version được ghi nhận; không dùng hash của output optimized làm identity ổn định nếu driver/codec chưa được pin.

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
