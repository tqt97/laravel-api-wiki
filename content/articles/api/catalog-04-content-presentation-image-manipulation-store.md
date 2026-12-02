---
id: catalog-04-content-presentation-image-manipulation-store
title: store(...)
summary: "Tra cứu store(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, store]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# store(...)

## Bản chất

`store(...)` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Transformations và crop semantics / Encode, quality và storage**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$path = $image->toWebp()->store(path: 'thumbnails', disk: 'private');
// Output: image được materialize và ghi vào private disk; trả storage key để caller lưu/đối soát.
```

**Bản chất.** `store()` encode rồi ghi file vào disk abstraction với visibility mặc định của disk. Đây là side effect persistence; kết quả path không tự bảo đảm metadata database đã commit, CDN đã invalidate hoặc job retry không tạo duplicate.

**Khi dùng.** Dùng cho media private hoặc workflow cần xử lý visibility riêng sau khi lưu. Khi cần public asset, chọn `storePublicly()` có chủ đích; khi metadata DB và file phải nhất quán, thiết kế cleanup/reconciliation hoặc outbox thay vì giả định transaction xuyên storage.

> [!WARNING]
> Khi kiểm tra, storage failure không tạo bản ghi DB trỏ tới key chưa tồn tại và retry không làm phình variant không kiểm soát. Cần kiểm tra return/exception theo disk driver; local disk thành công không chứng minh S3-compatible behavior.

## Khi dùng

Dùng cho media private hoặc workflow cần xử lý visibility riêng sau khi lưu. Khi cần public asset, chọn `storePublicly()` có chủ đích; khi metadata DB và file phải nhất quán, thiết kế cleanup/reconciliation hoặc outbox thay vì giả định transaction xuyên storage.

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
