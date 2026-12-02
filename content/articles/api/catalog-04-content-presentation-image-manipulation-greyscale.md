---
id: catalog-04-content-presentation-image-manipulation-greyscale
title: greyscale()
summary: "Tra cứu greyscale(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, greyscale]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# greyscale()

## Bản chất

`greyscale()` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Đọc từ disk, path, bytes và remote URL / Transformations và crop semantics**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$soft = $image->blur(8);
$crisp = $image->sharpen(10);
$redactionPreview = $image->pixelate(12);
$monochrome = $image->greyscale();

// Output: mỗi call trả về pipeline đã biến đổi pixel; không tạo file và không xóa source.
```

**Bản chất.** Đây là nhóm transformation trên pixel: `blur()` làm mềm chi tiết, `sharpen()` tăng tương phản cạnh, `pixelate()` thay vùng bằng các ô pixel và `greyscale()` bỏ thông tin màu. Chúng thường giữ dimensions nhưng thứ tự gọi, driver, alpha và encoder có thể ảnh hưởng output.

**Khi dùng.** Dùng cho hiệu ứng UI, thumbnail hoặc preview đã có policy rõ. Không dùng `blur()`/`pixelate()` để che secret, khuôn mặt hoặc dữ liệu cá nhân như một biện pháp bảo mật; nếu cần loại bỏ dữ liệu, crop/xóa vùng hoặc không phát hành pixel gốc. `sharpen()` cũng không khôi phục chi tiết đã mất và có thể khuếch đại artefact.

> [!WARNING]
> Khi kiểm tra, dimensions/alpha và vùng biến đổi phải đúng trên fixture đại diện, còn output sau encode phải đo thêm byte size và thời gian xử lý. Negative case phải chứng minh dữ liệu nhạy cảm không còn trong output; một ảnh “nhìn mờ” không phải bằng chứng redaction an toàn.

## Khi dùng

Dùng cho hiệu ứng UI, thumbnail hoặc preview đã có policy rõ. Không dùng `blur()`/`pixelate()` để che secret, khuôn mặt hoặc dữ liệu cá nhân như một biện pháp bảo mật; nếu cần loại bỏ dữ liệu, crop/xóa vùng hoặc không phát hành pixel gốc. `sharpen()` cũng không khôi phục chi tiết đã mất và có thể khuếch đại artefact.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Image::fromStorage(...)](./catalog-04-content-presentation-image-manipulation-image-fromstorage)
- [Image::fromUrl(...)](./catalog-04-content-presentation-image-manipulation-image-fromurl)
- [Image::read(...)](./catalog-04-content-presentation-image-manipulation-image-read)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/image-manipulation.md`.
- Bài nguồn: **Image manipulation API**; context: **Đọc từ disk, path, bytes và remote URL / Transformations và crop semantics**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
