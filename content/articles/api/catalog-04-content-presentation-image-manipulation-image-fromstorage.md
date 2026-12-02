---
id: catalog-04-content-presentation-image-manipulation-image-fromstorage
title: Image::fromStorage(...)
summary: "Tra cứu Image::fromStorage(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, image-fromstorage]
related: [catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read, catalog-04-content-presentation-image-manipulation-image-fromupload]
updated: 2026-12-02
---
# Image::fromStorage(...)

## Bản chất

`Image::fromStorage(...)` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Đọc ảnh và xử lý pipeline / Đọc từ disk, path, bytes và remote URL**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$image = Image::fromStorage('uploads/source.jpg', disk: 'private');
$preview = $image->scale(width: 800)->toWebp()->toBytes();
// Output: source được đọc từ disk đã chọn; bytes preview được tạo từ image object, không expose path private.
```

**Bản chất.** `fromStorage()` tạo image từ filesystem disk abstraction, tách nguồn lưu trữ khỏi transformation pipeline. Đọc thành công không đồng nghĩa file đã được authorize theo tenant hoặc đã an toàn để public.

**Khi dùng.** Dùng cho source đã được server resolve bằng path/ID và disk private. Với path từ request, kiểm tra ownership, canonical path và symlink boundary trước khi đọc.

> [!WARNING]
> Khi kiểm tra, tenant A không thể đọc path của tenant B dù biết filename; disk read lỗi phải có outcome rõ và không leak absolute path. Không thay `fromUrl()` bằng path user tùy ý để né SSRF mà bỏ qua authorization.

## Khi dùng

Dùng cho source đã được server resolve bằng path/ID và disk private. Với path từ request, kiểm tra ownership, canonical path và symlink boundary trước khi đọc.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Image::fromUrl(...)](./catalog-04-content-presentation-image-manipulation-image-fromurl)
- [Image::read(...)](./catalog-04-content-presentation-image-manipulation-image-read)
- [Image::fromUpload(...)](./catalog-04-content-presentation-image-manipulation-image-fromupload)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/image-manipulation.md`.
- Bài nguồn: **Image manipulation API**; context: **Đọc ảnh và xử lý pipeline / Đọc từ disk, path, bytes và remote URL**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
