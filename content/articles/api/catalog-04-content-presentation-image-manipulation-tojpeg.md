---
id: catalog-04-content-presentation-image-manipulation-tojpeg
title: toJpeg()
summary: "Tra cứu toJpeg(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, tojpeg]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# toJpeg()

## Bản chất

`toJpeg()` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Transformations và crop semantics / Encode, quality và storage**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$jpeg = $image->toJpeg()->quality(82)->toBytes();
$png = $image->toPng()->toBytes();
$avif = $image->toAvif()->quality(60)->toBytes();
// Output: ba representation khác nhau; alpha, animation, quality và browser support phụ thuộc format/driver.
```

**Bản chất.** Các API chọn encoder/representation, không chỉ đổi extension. JPEG thường không giữ alpha; PNG phù hợp lossless/alpha nhưng có thể lớn; AVIF có thể giảm bytes nhưng phụ thuộc codec và client support. Mỗi encoder có quality/metadata/animation semantics riêng.

**Khi dùng.** Chọn format theo asset contract và client matrix, không chọn chỉ vì file extension. Nếu cần fallback, lưu/serve variant có content negotiation rõ; không ép user upload format mới vào mọi browser hoặc worker.

> [!NOTE]
> Khi kiểm tra, phải kiểm tra MIME, alpha/animation, kích thước bytes và decode được trên driver/browser mục tiêu. Một format conversion thành công ở local không chứng minh codec production tương thích.

## Khi dùng

Chọn format theo asset contract và client matrix, không chọn chỉ vì file extension. Nếu cần fallback, lưu/serve variant có content negotiation rõ; không ép user upload format mới vào mọi browser hoặc worker.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
