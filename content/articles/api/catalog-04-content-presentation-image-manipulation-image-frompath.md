---
id: catalog-04-content-presentation-image-manipulation-image-frompath
title: Image::fromPath(...)
summary: "Tra cứu Image::fromPath(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, image-frompath]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# Image::fromPath(...)

## Bản chất

`Image::fromPath(...)` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Đọc ảnh và xử lý pipeline / Đọc từ disk, path, bytes và remote URL**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$image = Image::fromPath($absolutePath);
$size = $image->dimensions();
// Output: file tại path server-controlled được decode; dimensions chỉ có sau khi handler đọc source.
```

**Bản chất.** `fromPath()` đọc file từ filesystem path cụ thể, bỏ qua abstraction disk của Laravel. Path resolution, permission, symlink policy và cleanup thuộc application boundary trước khi API được gọi.

**Khi dùng.** Dùng cho file tạm hoặc artifact đã được server tạo trong thư mục allowlist. Với object storage, dùng disk API/`fromStorage()` để không biến storage key thành local path giả định.

> [!WARNING]
> Khi kiểm tra, path ngoài allowlist, symlink tới secret hoặc file của tenant khác không được đọc. Không nối path từ request; canonicalize và kiểm tra ownership trước decode.

## Khi dùng

Dùng cho file tạm hoặc artifact đã được server tạo trong thư mục allowlist. Với object storage, dùng disk API/`fromStorage()` để không biến storage key thành local path giả định.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Image::fromStorage(...)](./catalog-04-content-presentation-image-manipulation-image-fromstorage)
- [Image::fromUrl(...)](./catalog-04-content-presentation-image-manipulation-image-fromurl)
- [Image::read(...)](./catalog-04-content-presentation-image-manipulation-image-read)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/image-manipulation.md`.
- Bài nguồn: **Image manipulation API**; context: **Đọc ảnh và xử lý pipeline / Đọc từ disk, path, bytes và remote URL**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
