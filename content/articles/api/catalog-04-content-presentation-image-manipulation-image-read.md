---
id: catalog-04-content-presentation-image-manipulation-image-read
title: Image::read(...)
summary: "Tra cứu Image::read(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, image-read]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-fromupload]
updated: 2026-12-02
---
# Image::read(...)

## Bản chất

`Image::read(...)` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Đọc ảnh và xử lý pipeline / Đọc từ disk, path, bytes và remote URL**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$image = Image::read($uploadedFile);
$preview = $image->cover(1200, 800)->toWebp()->toBytes();
// Output: source bytes/upload object được decode thành image; preview chỉ được tạo sau validation/resource checks.
```

**Bản chất.** `read()` là entrypoint decode từ một input đã có trong application boundary, khác `fromUrl()` ở chỗ caller chịu trách nhiệm lấy bytes. Decode vẫn có thể tiêu tốn CPU/RAM trước transformation.

**Khi dùng.** Dùng sau file validation/quarantine và khi input đã được server kiểm soát. Tách decode khỏi storage persistence để có thể reject trước khi ghi file public.

> [!NOTE]
> Khi kiểm tra, input không đúng format, vượt pixel/byte/frame budget hoặc decode lỗi bị reject với error contract rõ; không trả 500 kèm raw parser path/exception cho client.

## Khi dùng

Dùng sau file validation/quarantine và khi input đã được server kiểm soát. Tách decode khỏi storage persistence để có thể reject trước khi ghi file public.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Image::fromStorage(...)](./catalog-04-content-presentation-image-manipulation-image-fromstorage)
- [Image::fromUrl(...)](./catalog-04-content-presentation-image-manipulation-image-fromurl)
- [Image::fromUpload(...)](./catalog-04-content-presentation-image-manipulation-image-fromupload)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/image-manipulation.md`.
- Bài nguồn: **Image manipulation API**; context: **Đọc ảnh và xử lý pipeline / Đọc từ disk, path, bytes và remote URL**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
