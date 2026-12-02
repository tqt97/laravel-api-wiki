---
id: catalog-04-content-presentation-image-manipulation-image-transformusing
title: Image::transformUsing(...)
summary: "Tra cứu Image::transformUsing(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, image-transformusing]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# Image::transformUsing(...)

## Bản chất

`Image::transformUsing(...)` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Metadata inspection và giới hạn bảo mật / Custom transformation và custom driver**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Image::transformUsing('gd', Pixelate::class, function (ImageInterface $image, Pixelate $transform) {
    return $image->pixelate($transform->size);
});
// Output: khi pipeline gặp Pixelate trên driver `gd`, handler đã đăng ký được gọi.
```

**Bản chất.** `transformUsing()` đăng ký implementation của một transformation cho driver cụ thể. Đây là application boot configuration; đăng ký trong request có thể lặp handler và làm behavior phụ thuộc thứ tự boot.

**Khi dùng.** Dùng khi transformation domain cần tái sử dụng và driver mặc định chưa có operation tương ứng. Tách custom transformation khỏi custom driver: chỉ tạo driver mới khi cần thay toàn bộ backend/codec contract.

> [!WARNING]
> Khi kiểm tra, cùng transformation có handler trên mọi driver production cần hỗ trợ và không bị đăng ký hai lần. Nếu GD/Imagick cho output khác nhau, khóa golden fixture/tolerance hoặc chỉ định một driver duy nhất cho contract đó.

## Khi dùng

Dùng khi transformation domain cần tái sử dụng và driver mặc định chưa có operation tương ứng. Tách custom transformation khỏi custom driver: chỉ tạo driver mới khi cần thay toàn bộ backend/codec contract.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Image::fromStorage(...)](./catalog-04-content-presentation-image-manipulation-image-fromstorage)
- [Image::fromUrl(...)](./catalog-04-content-presentation-image-manipulation-image-fromurl)
- [Image::read(...)](./catalog-04-content-presentation-image-manipulation-image-read)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/image-manipulation.md`.
- Bài nguồn: **Image manipulation API**; context: **Metadata inspection và giới hạn bảo mật / Custom transformation và custom driver**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
