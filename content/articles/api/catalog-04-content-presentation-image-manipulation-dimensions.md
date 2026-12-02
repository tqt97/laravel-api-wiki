---
id: catalog-04-content-presentation-image-manipulation-dimensions
title: dimensions()
summary: "Tra cứu dimensions(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, dimensions]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# dimensions()

## Bản chất

`dimensions()` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Encode, quality và storage / Metadata inspection và giới hạn bảo mật**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
[$width, $height] = $image->dimensions();
// Output: trả width/height của ảnh đã decode; đây là input cho bounds và aspect-ratio policy.
```

**Bản chất.** `dimensions()` đọc kích thước pixel của image object sau decode. Nó không thay thế giới hạn kích thước trước decode và không chứng minh file an toàn.

**Khi dùng.** Dùng để tính crop box, kiểm tra aspect ratio hoặc ghi metadata đã xác minh. Không dùng width/height từ client để bỏ qua validation của upload.

> [!WARNING]
> Khi kiểm tra, ảnh vượt `max_width`/`max_height` bị từ chối trước transformation và ảnh hợp lệ trả đúng dimensions sau orientation policy. Pixel count cực lớn vẫn có thể làm tốn RAM trước khi API này được gọi.

## Khi dùng

Dùng để tính crop box, kiểm tra aspect ratio hoặc ghi metadata đã xác minh. Không dùng width/height từ client để bỏ qua validation của upload.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Image::fromStorage(...)](./catalog-04-content-presentation-image-manipulation-image-fromstorage)
- [Image::fromUrl(...)](./catalog-04-content-presentation-image-manipulation-image-fromurl)
- [Image::read(...)](./catalog-04-content-presentation-image-manipulation-image-read)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/image-manipulation.md`.
- Bài nguồn: **Image manipulation API**; context: **Encode, quality và storage / Metadata inspection và giới hạn bảo mật**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
