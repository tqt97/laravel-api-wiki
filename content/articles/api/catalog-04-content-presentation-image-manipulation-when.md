---
id: catalog-04-content-presentation-image-manipulation-when
title: when()
summary: "Tra cứu when(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, when]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# when()

## Bản chất

`when()` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Đọc từ disk, path, bytes và remote URL / Transformations và crop semantics**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$processed = $image->when(
    $validated['square'],
    fn ($image) => $image->cover(400, 400),
    fn ($image) => $image->scale(width: 800),
);

// Output: chỉ nhánh square hoặc nhánh preview được áp dụng; callback còn lại không chạy.
```

**Bản chất.** `when()` chọn callback theo điều kiện và trả lại image pipeline để chain tiếp. Nó không trì hoãn I/O theo nghĩa queue và không nên chứa upload/query/dispatch ẩn.

**Khi dùng.** Dùng để biểu đạt pipeline theo policy đã validate. Callback nên thuần transformation; không upload, query hoặc dispatch job ẩn trong chain.

> [!NOTE]
> Khi kiểm tra, điều kiện `true` chỉ chạy callback nhánh đầu, `false` chạy nhánh fallback; cả hai nhánh phải trả cùng loại pipeline. Validate boolean/policy trước khi đưa vào transformation.

## Khi dùng

Dùng để biểu đạt pipeline theo policy đã validate. Callback nên thuần transformation; không upload, query hoặc dispatch job ẩn trong chain.

## Khi không dùng

Nó không trì hoãn I/O theo nghĩa queue và không nên chứa upload/query/dispatch ẩn.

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
