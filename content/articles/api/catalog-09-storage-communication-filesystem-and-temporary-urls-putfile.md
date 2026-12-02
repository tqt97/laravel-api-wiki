---
id: catalog-09-storage-communication-filesystem-and-temporary-urls-putfile
title: putFile()
summary: "Tra cứu putFile(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Storage & Communication
language: PHP
source: Laravel Framework 13.x / api-catalog/09-storage-communication/filesystem-and-temporary-urls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, storage-communication, putfile]
related: [catalog-09-storage-communication-filesystem-and-temporary-urls-storage-disk, catalog-09-storage-communication-filesystem-and-temporary-urls-put, catalog-09-storage-communication-filesystem-and-temporary-urls-putfileas]
updated: 2026-12-02
---
# putFile()

## Bản chất

`putFile()` là API được tách riêng từ bài **Filesystem và temporary URLs**. Context nguồn: **Bảng tổng quan API / Chọn disk và ghi file**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$path = Storage::disk('private')->putFile(
    'documents',
    $request->file('document'),
);
// Output: path tương đối với tên file được framework/adapter sinh tự động; false/exception nếu write thất bại.
```

**Bản chất.** `putFile()` stream `File`/`UploadedFile` và tự sinh tên, giúp tránh collision và không phụ thuộc filename client.

**Khi dùng.** Dùng cho upload user khi key không cần giữ tên gốc. Validate size/MIME/content trước khi ghi và lưu path trả về vào domain record sau write thành công.

> [!IMPORTANT]
> Upload thành công và DB commit là hai sự kiện khác nhau. Nếu DB fail sau write, cần cleanup job/reconciliation; nếu write fail, không tạo record trỏ vào path tưởng tượng.

## Khi dùng

Dùng cho upload user khi key không cần giữ tên gốc. Validate size/MIME/content trước khi ghi và lưu path trả về vào domain record sau write thành công.

## Khi không dùng

``` **Bản chất.** `putFile()` stream `File`/`UploadedFile` và tự sinh tên, giúp tránh collision và không phụ thuộc filename client.

## API liên quan

- [Storage::disk()](./catalog-09-storage-communication-filesystem-and-temporary-urls-storage-disk)
- [put()](./catalog-09-storage-communication-filesystem-and-temporary-urls-put)
- [putFileAs()](./catalog-09-storage-communication-filesystem-and-temporary-urls-putfileas)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/09-storage-communication/filesystem-and-temporary-urls.md`.
- Bài nguồn: **Filesystem và temporary URLs**; context: **Bảng tổng quan API / Chọn disk và ghi file**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
