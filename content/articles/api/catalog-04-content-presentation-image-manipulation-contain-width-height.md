---
id: catalog-04-content-presentation-image-manipulation-contain-width-height
title: contain($width, $height)
summary: "Tra cứu contain($width, $height): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, contain-width-height]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# contain($width, $height)

## Bản chất

`contain($width, $height)` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Đọc từ disk, path, bytes và remote URL / Transformations và crop semantics**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$poster = $request->image('poster')->contain(1200, 630, background: 'ffffff');

// Output: toàn bộ ảnh nằm trong box 1200x630; phần trống dùng background đã chọn.
```

**Bản chất.** `contain()` scale ảnh để toàn bộ nội dung nằm trong box, nên một chiều có thể nhỏ hơn kích thước box. Background/letterbox là một phần của output contract và cần ổn định giữa driver.

**Khi dùng.** Dùng cho poster/document preview cần giữ toàn bộ nội dung. So với `cover()`, nó không hy sinh pixel ở cạnh nhưng output có thể không đầy khung.

> [!NOTE]
> Khi kiểm tra, không có pixel nội dung bị crop và output có background đúng policy. Nếu client yêu cầu ảnh lấp đầy tile, `contain()` là lựa chọn sai; dùng `cover()`.

## Khi dùng

Dùng cho poster/document preview cần giữ toàn bộ nội dung. So với `cover()`, nó không hy sinh pixel ở cạnh nhưng output có thể không đầy khung.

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
