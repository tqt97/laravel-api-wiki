---
id: catalog-04-content-presentation-image-manipulation-mimetype
title: mimeType()
summary: "Tra cứu mimeType(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, mimetype]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# mimeType()

## Bản chất

`mimeType()` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Encode, quality và storage / Metadata inspection và giới hạn bảo mật**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$mime = $image->mimeType();
// Output: MIME type được image handler nhận diện từ image object sau decode.
```

**Bản chất.** `mimeType()` trả MIME type mà handler nhận diện từ image object đã decode. Nó là metadata quan sát được sau bước đọc/parse, không phải bằng chứng authorization, quarantine hoặc an toàn tuyệt đối của bytes.

**Khi dùng.** Dùng để chọn encoder/response policy sau khi đã kiểm tra allowlist format. Với upload, reject trước khi lưu public nếu MIME không nằm trong policy; không lấy `Content-Type` do client gửi làm nguồn sự thật.

> [!WARNING]
> Khi kiểm tra, file giả extension nhưng nội dung không hợp lệ bị reject ở validation/decode; `mimeType()` không thay giới hạn bytes/pixels và không tự strip EXIF/location metadata. Failure response không được leak parser path.

## Khi dùng

Dùng để chọn encoder/response policy sau khi đã kiểm tra allowlist format. Với upload, reject trước khi lưu public nếu MIME không nằm trong policy; không lấy `Content-Type` do client gửi làm nguồn sự thật.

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
