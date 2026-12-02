---
id: catalog-04-content-presentation-image-manipulation-tobytes
title: toBytes()
summary: "Tra cứu toBytes(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, tobytes]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# toBytes()

## Bản chất

`toBytes()` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Transformations và crop semantics / Encode, quality và storage**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$bytes = $image->toWebp()->quality(82)->toBytes();
// Output: raw encoded bytes được trả về trong memory; chưa có storage side effect.
```

**Bản chất.** `toBytes()` materialize encoded representation thành chuỗi bytes để trả về response, queue payload nội bộ hoặc adapter khác. Nó giữ toàn bộ output trong memory và không cung cấp persistence, retry hay content-disposition policy.

**Khi dùng.** Dùng cho ảnh nhỏ có giới hạn kích thước rõ, nơi caller cần kiểm soát response hoặc upload tiếp sang provider. Với ảnh lớn/variants nhiều, ưu tiên ghi stream/storage và tránh đặt bytes vào log, session hoặc queue payload.

> [!WARNING]
> Khi kiểm tra, memory usage tăng theo kích thước encoded output và exception xảy ra trước khi có file nào tồn tại. Không dùng thành công của `toBytes()` làm bằng chứng upload đã durable hoặc client đã nhận đủ bytes.

## Khi dùng

Dùng cho ảnh nhỏ có giới hạn kích thước rõ, nơi caller cần kiểm soát response hoặc upload tiếp sang provider. Với ảnh lớn/variants nhiều, ưu tiên ghi stream/storage và tránh đặt bytes vào log, session hoặc queue payload.

## Khi không dùng

Không dùng thành công của `toBytes()` làm bằng chứng upload đã durable hoặc client đã nhận đủ bytes.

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
