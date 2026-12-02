---
id: catalog-04-content-presentation-image-manipulation-image-frombase64
title: Image::fromBase64(...)
summary: "Tra cứu Image::fromBase64(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, image-frombase64]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# Image::fromBase64(...)

## Bản chất

`Image::fromBase64(...)` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Đọc ảnh và xử lý pipeline / Đọc từ disk, path, bytes và remote URL**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$image = Image::fromBase64($dataUri);
$bytes = $image->toPng()->toBytes();
// Output: data URI/base64 được decode thành image; base64 overhead và MIME policy vẫn phải được kiểm soát.
```

**Bản chất.** `fromBase64()` nhận text encoding thay vì file/bytes trực tiếp, nên phải xử lý prefix, alphabet, padding và giới hạn kích thước trước khi decode. MIME trong data URI là metadata không đáng tin nếu chưa đối chiếu bytes thật.

**Khi dùng.** Dùng cho payload inline nhỏ đã có size limit và schema rõ. Với ảnh lớn, dùng multipart/object upload để tránh nhân đôi memory do base64 và không đưa data URI tùy ý vào public HTML.

> [!WARNING]
> Khi kiểm tra, base64 malformed, payload vượt limit hoặc MIME không allowlist bị reject trước image decode; không dùng MIME prefix để cấp quyền lưu public hay bỏ qua content sniffing.

## Khi dùng

Dùng cho payload inline nhỏ đã có size limit và schema rõ. Với ảnh lớn, dùng multipart/object upload để tránh nhân đôi memory do base64 và không đưa data URI tùy ý vào public HTML.

## Khi không dùng

> [!WARNING] > Khi kiểm tra, base64 malformed, payload vượt limit hoặc MIME không allowlist bị reject trước image decode; không dùng MIME prefix để cấp quyền lưu public hay bỏ qua content sniffing.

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
