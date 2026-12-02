---
id: catalog-04-content-presentation-image-manipulation-resize-width-height
title: resize($width, $height)
summary: "Tra cứu resize($width, $height): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, resize-width-height]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# resize($width, $height)

## Bản chất

`resize($width, $height)` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Đọc từ disk, path, bytes và remote URL / Transformations và crop semantics**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$thumbnail = $request->image('avatar')->resize(1200, 800);

// Output: pipeline tạo ảnh 1200x800 theo contract của driver; ảnh có thể bị méo nếu tỷ lệ nguồn khác tỷ lệ đích.
```

**Bản chất.** `resize()` yêu cầu kích thước đích cụ thể và có thể ép cả chiều rộng lẫn chiều cao. Nó không tự biểu đạt ý định “giữ tỷ lệ” hay “lấp đầy khung”; hai ý định đó thuộc `scale()` và `cover()`.

**Khi dùng.** Dùng khi kích thước đích đã biết và chấp nhận semantics fit của driver. Nếu phải giữ tỷ lệ, dùng `scale()`; nếu phải lấp đầy khung, dùng `cover()`.

> [!NOTE]
> Khi kiểm tra, ảnh output có đúng dimensions đã yêu cầu; nếu tỷ lệ nguồn khác tỷ lệ đích, test riêng việc có chấp nhận distortion hay phải đổi sang `scale()`/`cover()`. Pixel limit đầu vào vẫn phải được áp dụng trước decode.

## Khi dùng

Dùng khi kích thước đích đã biết và chấp nhận semantics fit của driver. Nếu phải giữ tỷ lệ, dùng `scale()`; nếu phải lấp đầy khung, dùng `cover()`.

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
