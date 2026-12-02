---
id: catalog-04-content-presentation-image-manipulation-scale-width
title: scale(width: ...)
summary: "Tra cứu scale(width: ...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, scale-width]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# scale(width: ...)

## Bản chất

`scale(width: ...)` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Đọc từ disk, path, bytes và remote URL / Transformations và crop semantics**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$thumbnail = $request->image('avatar')->scale(width: 1200);

// Output: chiều rộng là 1200; chiều cao được suy ra để giữ aspect ratio của ảnh nguồn.
```

**Bản chất.** `scale()` thay đổi kích thước theo một chiều và giữ tỷ lệ nguồn, nên phù hợp preview không crop. Kết quả không nhất thiết có đúng box dimensions như `cover()`.

**Khi dùng.** Dùng cho preview không được phép méo ảnh. So với `resize()`, API này ưu tiên tỷ lệ; vẫn cần giới hạn pixel count đầu vào.

> [!NOTE]
> Khi kiểm tra, một chiều được giữ tỷ lệ theo nguồn và không có pixel ở cạnh bị cắt. Ảnh panorama/ảnh cực lớn vẫn cần giới hạn pixel trước khi gọi `scale()`.

## Khi dùng

Dùng cho preview không được phép méo ảnh. So với `resize()`, API này ưu tiên tỷ lệ; vẫn cần giới hạn pixel count đầu vào.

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
