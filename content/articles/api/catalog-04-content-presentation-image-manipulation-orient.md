---
id: catalog-04-content-presentation-image-manipulation-orient
title: orient()
summary: "Tra cứu orient(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, orient]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# orient()

## Bản chất

`orient()` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Đọc từ disk, path, bytes và remote URL / Transformations và crop semantics**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$normalized = $request->image('camera-upload')->orient();

// Output: pixel được normalize theo EXIF orientation để crop/resize dùng hệ tọa độ nhìn thấy.
```

**Bản chất.** `orient()` chuyển orientation metadata thành hướng pixel mà các transformation tiếp theo nhìn thấy. Nó không tự strip toàn bộ EXIF và không thay validation/quarantine.

**Khi dùng.** Gọi trước `crop()`/`resize()` khi ảnh từ camera có EXIF orientation. Metadata EXIF có thể bị giữ/xóa riêng; không coi `orient()` là metadata sanitizer.

> [!NOTE]
> Khi kiểm tra, ảnh chụp portrait không bị crop theo hệ tọa độ chưa xoay; test cả file không có EXIF và file có từng orientation value. Gọi trước crop/resize khi coordinates được tính từ UI.

## Khi dùng

Gọi trước `crop()`/`resize()` khi ảnh từ camera có EXIF orientation. Metadata EXIF có thể bị giữ/xóa riêng; không coi `orient()` là metadata sanitizer.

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
