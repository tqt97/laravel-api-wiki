---
id: catalog-04-content-presentation-image-manipulation-cover-width-height
title: cover($width, $height)
summary: "Tra cứu cover($width, $height): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, cover-width-height]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# cover($width, $height)

## Bản chất

`cover($width, $height)` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Đọc từ disk, path, bytes và remote URL / Transformations và crop semantics**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$avatar = $request->image('avatar')->cover(400, 400);

// Output: ảnh output phủ kín box 400x400; vùng ngoài crop box bị loại bỏ.
```

**Bản chất.** `cover()` scale ảnh đủ lớn để lấp đầy box rồi crop phần dư. Nó ưu tiên kích thước box hơn việc giữ toàn bộ nội dung; focal point mặc định không phải lúc nào cũng nằm ở tâm chủ thể.

**Khi dùng.** Dùng cho avatar/card cần box cố định. Nếu nội dung ở rìa quan trọng, chọn `contain()` hoặc crop theo focal point thay vì crop tâm mặc định.

> [!NOTE]
> Khi kiểm tra, output luôn đủ 400x400 và test ảnh có chủ thể sát mép. Nếu crop tâm làm mất nội dung, chuyển sang `crop(..., x:, y:)` sau khi tính focal point từ server-side metadata.

## Khi dùng

Dùng cho avatar/card cần box cố định. Nếu nội dung ở rìa quan trọng, chọn `contain()` hoặc crop theo focal point thay vì crop tâm mặc định.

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
