---
id: catalog-09-storage-communication-filesystem-and-temporary-urls-exists
title: exists()
summary: "Tra cứu exists(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Storage & Communication
language: PHP
source: Laravel Framework 13.x / api-catalog/09-storage-communication/filesystem-and-temporary-urls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, storage-communication, exists]
related: [catalog-09-storage-communication-filesystem-and-temporary-urls-storage-disk, catalog-09-storage-communication-filesystem-and-temporary-urls-put, catalog-09-storage-communication-filesystem-and-temporary-urls-putfile]
updated: 2026-12-02
---
# exists()

## Bản chất

`exists()` là API được tách riêng từ bài **Filesystem và temporary URLs**. Context nguồn: **Chọn disk và ghi file / Đọc, tải và cấp capability URL**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$exists = Storage::disk('private')->exists($document->path);
// Output: bool theo trạng thái adapter tại thời điểm kiểm tra.
```

**Bản chất.** `exists()` hỏi object store về presence. Nó không kiểm tra authorization, checksum, MIME, readability hay future download success.

**Khi dùng.** Dùng cho diagnostics/UI hoặc quyết định thông báo missing object; không dùng như bước bắt buộc trước mọi download nếu có thể chấp nhận race.

> [!NOTE]
> `exists()` rồi `download()` tạo hai round trip và vẫn có race object bị xóa giữa hai lệnh. Nếu cần 404, map lỗi đọc trực tiếp và ghi metric missing-object.

## Khi dùng

Dùng cho diagnostics/UI hoặc quyết định thông báo missing object; không dùng như bước bắt buộc trước mọi download nếu có thể chấp nhận race.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Storage::disk()](./catalog-09-storage-communication-filesystem-and-temporary-urls-storage-disk)
- [put()](./catalog-09-storage-communication-filesystem-and-temporary-urls-put)
- [putFile()](./catalog-09-storage-communication-filesystem-and-temporary-urls-putfile)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/09-storage-communication/filesystem-and-temporary-urls.md`.
- Bài nguồn: **Filesystem và temporary URLs**; context: **Chọn disk và ghi file / Đọc, tải và cấp capability URL**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
