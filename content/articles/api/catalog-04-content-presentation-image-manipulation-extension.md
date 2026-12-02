---
id: catalog-04-content-presentation-image-manipulation-extension
title: extension()
summary: "Tra cứu extension(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, extension]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# extension()

## Bản chất

`extension()` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Encode, quality và storage / Metadata inspection và giới hạn bảo mật**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$extension = $image->extension();
// Output: extension canonical do handler suy ra từ image format; không lấy từ filename upload.
```

**Bản chất.** `extension()` trả phần mở rộng phù hợp với format mà image object đang đại diện, thường dùng để tạo tên output hoặc chọn encoder. Nó không kiểm tra filename gốc và không phải allowlist validator độc lập.

**Khi dùng.** Dùng sau decode thành công để tạo storage key server-side hoặc đồng bộ extension với bytes đã encode. Nếu chỉ cần HTTP `Content-Type`, dùng `mimeType()`; nếu cần quyết định được phép upload, dùng validation/decode policy trước đó.

> [!WARNING]
> Khi kiểm tra, tên file client như `avatar.php` không làm output thành PHP file và format không hợp lệ bị reject trước storage. Không nối extension từ request vào path hoặc dùng extension đơn lẻ để cấp quyền public.

## Khi dùng

Dùng sau decode thành công để tạo storage key server-side hoặc đồng bộ extension với bytes đã encode. Nếu chỉ cần HTTP `Content-Type`, dùng `mimeType()`; nếu cần quyết định được phép upload, dùng validation/decode policy trước đó.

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
