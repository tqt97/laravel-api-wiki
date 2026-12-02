---
id: catalog-04-content-presentation-image-manipulation-crop-width-height-x-y
title: crop(width, height, x:, y:)
summary: "Tra cứu crop(width, height, x:, y:): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, crop-width-height-x-y]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# crop(width, height, x:, y:)

## Bản chất

`crop(width, height, x:, y:)` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Đọc từ disk, path, bytes và remote URL / Transformations và crop semantics**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$face = $request->image('avatar')->crop(width: 400, height: 400, x: 120, y: 80);
$legacyFace = $request->image('avatar')->crop(400, 400, 120, 80);

// Output: cả hai invocation tạo crop box (120, 80, 400x400) sau khi orientation đã được chuẩn hóa.
```

**Bản chất.** `crop()` chọn một vùng pixel cụ thể; `x`/`y` là tọa độ trên ảnh tại thời điểm gọi. Named arguments làm rõ ý nghĩa tọa độ, còn positional arguments giữ tương thích với code legacy nhưng dễ đảo thứ tự. Gọi `orient()` trước đó nếu tọa độ đến từ editor hiển thị ảnh đã xoay.

**Khi dùng.** Dùng khi crop box đến từ focal point/editor. Ưu tiên named arguments ở code mới; chỉ dùng positional khi contract của driver/legacy đã cố định. Validate tọa độ không âm và không vượt bounds; không tin crop coordinates từ client nếu chúng ảnh hưởng resource khác.

> [!NOTE]
> Khi kiểm tra, named và positional invocation phải tạo cùng crop box; crop ngoài bounds phải bị reject trước decode/transform và không được thay đổi resource hoặc tenant scope.

## Khi dùng

Dùng khi crop box đến từ focal point/editor. Ưu tiên named arguments ở code mới; chỉ dùng positional khi contract của driver/legacy đã cố định. Validate tọa độ không âm và không vượt bounds; không tin crop coordinates từ client nếu chúng ảnh hưởng resource khác.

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
