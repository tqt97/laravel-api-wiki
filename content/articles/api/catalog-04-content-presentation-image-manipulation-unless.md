---
id: catalog-04-content-presentation-image-manipulation-unless
title: unless()
summary: "Tra cứu unless(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/image-manipulation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, unless]
related: [catalog-04-content-presentation-image-manipulation-image-fromstorage, catalog-04-content-presentation-image-manipulation-image-fromurl, catalog-04-content-presentation-image-manipulation-image-read]
updated: 2026-12-02
---
# unless()

## Bản chất

`unless()` là API được tách riêng từ bài **Image manipulation API**. Context nguồn: **Đọc từ disk, path, bytes và remote URL / Transformations và crop semantics**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$processed = $image->unless(
    $validated['keep_original_format'],
    fn ($image) => $image->toWebp()->quality(82),
);
// Output: transformation chỉ chạy khi điều kiện là false; true giữ nguyên format pipeline hiện tại.
```

**Bản chất.** `unless()` là nhánh phủ định của `when()`: callback chính chạy khi điều kiện false. Nó chỉ điều khiển composition của pipeline, không tạo queue/deferred execution và không validate input thay caller.

**Khi dùng.** Dùng cho policy kiểu “trừ khi giữ format gốc”; nếu điều kiện có nhiều nhánh nghiệp vụ, dùng service/policy rõ ràng thay vì chain boolean khó đọc.

> [!NOTE]
> Khi kiểm tra, `true` không encode lại và `false` chỉ encode một lần; test cả hai nhánh để tránh vô tình làm mất metadata hoặc tăng chi phí xử lý.

| API | Semantics | Dùng khi / lưu ý |
| --- | --- | --- |
| `resize($width, $height)` | Fit dimensions | Có thể thay tỷ lệ nếu ép cả hai chiều; chọn constrain semantics rõ |
| `scale(width: ...)` | Resize giữ aspect ratio | Thumbnail/preview không crop |
| `cover($width, $height)` | Resize rồi crop để phủ kín box | Avatar/card cần khung cố định; crop mặc định thường lấy tâm, dùng `crop(width, height, x:, y:)` hoặc focal-point logic riêng nếu subject lệch tâm |
| `contain($width, $height)` | Fit toàn ảnh trong khung | Giữ toàn bộ nội dung, có thể có padding/background |
| `crop(width, height, x, y)` | Crop vùng xác định | Tọa độ cần bounds check; input client không được tùy ý truy cập pixels quá lớn |
| `orient()` | Sửa hướng theo EXIF | Thường gọi trước crop/resize |
| `blur()`, `sharpen()`, `pixelate()`, `greyscale()` | Effect trên pixel | Chi phí xử lý; không phải sanitizer hay cơ chế ẩn dữ liệu nhạy cảm |

Pipeline transformations chạy theo thứ tự; crop trước resize khác resize rồi crop. Giới hạn dimensions, pixel count, animation frames, upload bytes, queue concurrency và timeout để tránh decompression bomb/RAM exhaustion.

Image instance hỗ trợ `when()`/`unless()` (Conditionable) để biến thể pipeline theo option đã validate; không chuyển thẳng input số tùy ý thành crop/resize dimensions vì có thể ép xử lý ảnh cực lớn.

```php
$image = $request->image('avatar')
    ->orient()
    ->when($validated['square'], fn ($image) => $image->cover(400, 400))
    ->unless($validated['keep_original_format'], fn ($image) => $image->toWebp());
// Output: pipeline giữ orientation, chỉ chọn một branch kích thước và đổi format khi policy cho phép.
```

## Khi dùng

Dùng cho policy kiểu “trừ khi giữ format gốc”; nếu điều kiện có nhiều nhánh nghiệp vụ, dùng service/policy rõ ràng thay vì chain boolean khó đọc.

## Khi không dùng

> [!NOTE] > Khi kiểm tra, `true` không encode lại và `false` chỉ encode một lần; test cả hai nhánh để tránh vô tình làm mất metadata hoặc tăng chi phí xử lý. Giới hạn dimensions, pixel count, animation frames, upload bytes, queue concurrency và timeout để tránh decompression bomb/RAM exhaustion.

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
