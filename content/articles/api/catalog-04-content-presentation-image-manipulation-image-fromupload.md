---
id: catalog-04-content-presentation-image-manipulation-image-fromupload
title: Image::fromUpload(...)
summary: "Tra cứu Image::fromUpload(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, image-fromupload]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# Image::fromUpload(...)

## Bản chất

`Image::fromUpload(...)` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Đọc ảnh và xử lý pipeline / Đọc từ disk, path, bytes và remote URL**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$image = Image::fromUpload($request->file('avatar'));
// Output: uploaded file được đưa vào image pipeline; validation/ownership vẫn thuộc caller.
```

**Bản chất.** `fromUpload()` lấy một uploaded-file object làm source và nối nó vào decoder. API này nhận boundary từ HTTP upload, nên không tự đảm bảo MIME, byte size, pixel budget, virus scan hoặc tenant ownership đã được kiểm tra.

**Khi dùng.** Dùng sau request validation và trước khi lưu variant. Giữ file upload ở quarantine/private location cho tới khi decode, policy và persistence đều thành công.

> [!WARNING]
> Khi kiểm tra, upload giả extension, quá giới hạn hoặc không decode được bị reject trước public storage; lỗi không trả absolute path/parser detail. `fromUpload()` không thay thế validation rule hoặc malware scanning.

## Khi dùng

Dùng sau request validation và trước khi lưu variant. Giữ file upload ở quarantine/private location cho tới khi decode, policy và persistence đều thành công.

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
