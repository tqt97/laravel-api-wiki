---
id: catalog-04-content-presentation-image-manipulation-todatauri
title: toDataUri()
summary: "Tra cứu toDataUri(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, todatauri]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# toDataUri()

## Bản chất

`toDataUri()` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Transformations và crop semantics / Encode, quality và storage**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$base64 = $image->toPng()->toBase64();
$dataUri = $image->toPng()->toDataUri();
// Output: base64 raw và data URI cùng giữ encoded bytes nhưng data URI có thêm MIME prefix.
```

**Bản chất.** Hai API chuyển encoded bytes thành text; `toDataUri()` thêm scheme/MIME để nhúng trực tiếp vào HTML/CSS, còn `toBase64()` chỉ trả payload base64. Base64 làm payload lớn hơn và không tạo storage/delivery guarantee.

**Khi dùng.** Dùng cho icon/preview rất nhỏ hoặc protocol bắt buộc text. Không dùng cho ảnh upload lớn, email/JSON payload lớn hoặc dữ liệu user chưa có content policy; lưu object và trả URL thường tiết kiệm memory hơn.

> [!WARNING]
> Khi kiểm tra, payload tăng kích thước đáng kể và không bị nối vào HTML/attribute tùy ý. Data URI không biến bytes thành trusted content; vẫn phải kiểm soát MIME, CSP, size limit và cache policy ở sink.

## Khi dùng

Dùng cho icon/preview rất nhỏ hoặc protocol bắt buộc text. Không dùng cho ảnh upload lớn, email/JSON payload lớn hoặc dữ liệu user chưa có content policy; lưu object và trả URL thường tiết kiệm memory hơn.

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
