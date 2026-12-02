---
id: catalog-04-content-presentation-image-manipulation-image-fromurl
title: Image::fromUrl(...)
summary: "Tra cứu Image::fromUrl(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, image-fromurl]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-read, catalog-04-content-presentation-image-manipulation-image-fromupload]
updated: 2026-12-02
---
# Image::fromUrl(...)

## Bản chất

`Image::fromUrl(...)` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Đọc ảnh và xử lý pipeline / Đọc từ disk, path, bytes và remote URL**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$image = Image::fromUrl($trustedUrl, timeout: 3)
    ->scale(width: 1200);
// Output: image được đọc từ remote source đã allowlist rồi đưa vào transformation pipeline.
```

**Bản chất.** `fromUrl()` mở network boundary trước khi image handler decode bytes. Nó không tự biến URL thành trusted input, không tự chống SSRF đầy đủ và không bảo đảm remote server trả đúng MIME/size đã quảng cáo.

**Khi dùng.** Chỉ dùng với URL được server resolve từ provider/allowlist. Với user-provided URL, dùng import service có DNS/IP policy, redirect limit, connect/read timeout, byte/pixel limit và quarantine.

> [!WARNING]
> Khi kiểm tra, request tới localhost, private IP, metadata endpoint, redirect chain và response vượt byte limit đều bị chặn trước decode. Timeout không thay allowlist; DNS resolution/redirect cần được kiểm soát ở network layer.

## Khi dùng

Chỉ dùng với URL được server resolve từ provider/allowlist. Với user-provided URL, dùng import service có DNS/IP policy, redirect limit, connect/read timeout, byte/pixel limit và quarantine.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Image::fromStorage(...)](./catalog-04-content-presentation-image-manipulation-image-fromstorage)
- [Image::read(...)](./catalog-04-content-presentation-image-manipulation-image-read)
- [Image::fromUpload(...)](./catalog-04-content-presentation-image-manipulation-image-fromupload)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/image-manipulation.md`.
- Bài nguồn: **Image manipulation API**; context: **Đọc ảnh và xử lý pipeline / Đọc từ disk, path, bytes và remote URL**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
