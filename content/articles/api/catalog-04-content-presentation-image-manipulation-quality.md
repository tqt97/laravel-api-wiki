---
id: catalog-04-content-presentation-image-manipulation-quality
title: quality(...)
summary: "Tra cứu quality(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, quality]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# quality(...)

## Bản chất

`quality(...)` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Transformations và crop semantics / Encode, quality và storage**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$preview = $image->toWebp()->quality(82);
$bytes = $preview->toBytes();
// Output: WebP được encode với quality policy 82 khi bytes được materialize; kích thước thực tế phụ thuộc input/driver.
```

**Bản chất.** `quality()` đặt tham số chất lượng cho encoder kế tiếp trong pipeline; đây là trade-off giữa kích thước, chi tiết và thời gian encode, không phải một tiêu chuẩn chất lượng tuyệt đối giữa JPEG/WebP/AVIF hoặc giữa các driver.

**Khi dùng.** Dùng quality profile theo loại asset, ví dụ thumbnail và ảnh gốc có ngưỡng khác nhau. Đặt giá trị từ server-side policy, đo trên fixture đại diện và không lấy số quality từ request làm giới hạn tài nguyên duy nhất.

> [!NOTE]
> Khi kiểm tra, phải kiểm tra byte size, visual tolerance và thời gian encode trên driver production; cùng một số `82` không đảm bảo cùng kích thước hoặc chất lượng cảm nhận. Quality cao hơn cũng có thể làm queue/memory cost tăng.

## Khi dùng

Dùng quality profile theo loại asset, ví dụ thumbnail và ảnh gốc có ngưỡng khác nhau. Đặt giá trị từ server-side policy, đo trên fixture đại diện và không lấy số quality từ request làm giới hạn tài nguyên duy nhất.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Image::fromStorage(...)](./catalog-04-content-presentation-image-manipulation-image-fromstorage)
- [Image::fromUrl(...)](./catalog-04-content-presentation-image-manipulation-image-fromurl)
- [Image::read(...)](./catalog-04-content-presentation-image-manipulation-image-read)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/image-manipulation.md`.
- Bài nguồn: **Image manipulation API**; context: **Transformations và crop semantics / Encode, quality và storage**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
