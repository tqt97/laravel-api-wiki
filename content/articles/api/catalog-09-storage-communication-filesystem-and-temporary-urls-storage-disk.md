---
id: catalog-09-storage-communication-filesystem-and-temporary-urls-storage-disk
title: Storage::disk()
summary: "Tra cứu Storage::disk(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Storage & Communication
language: PHP
source: Laravel Framework 13.x / api-catalog/09-storage-communication/filesystem-and-temporary-urls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, storage-communication, storage-disk]
related: [catalog-09-storage-communication-filesystem-and-temporary-urls-put, catalog-09-storage-communication-filesystem-and-temporary-urls-putfile, catalog-09-storage-communication-filesystem-and-temporary-urls-putfileas]
updated: 2026-12-02
---
# Storage::disk()

## Bản chất

`Storage::disk()` là API được tách riêng từ bài **Filesystem và temporary URLs**. Context nguồn: **Bảng tổng quan API / Chọn disk và ghi file**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$private = Storage::disk('private');
$public = Storage::disk('public');
// Output: hai filesystem adapter khác nhau; mọi put/download/delete sau đó chạy trên disk đã chọn.
```

**Bản chất.** `Storage::disk($name)` lấy filesystem adapter theo cấu hình. Disk xác định root, visibility, driver và capability; nó không biết user nào được phép đọc object.

**Khi dùng.** Chọn disk tường minh ở boundary nghiệp vụ thay vì dựa vào default disk, đặc biệt khi private/public/object-store có policy khác nhau.

> [!WARNING]
> `private` không tự authorize tenant/user. Policy phải chạy trước `download()`/`temporaryUrl()`; key object không nên chứa PII hoặc được coi là secret duy nhất.

## Khi dùng

Chọn disk tường minh ở boundary nghiệp vụ thay vì dựa vào default disk, đặc biệt khi private/public/object-store có policy khác nhau.

## Khi không dùng

Policy phải chạy trước `download()`/`temporaryUrl()`; key object không nên chứa PII hoặc được coi là secret duy nhất.

## API liên quan

- [put()](./catalog-09-storage-communication-filesystem-and-temporary-urls-put)
- [putFile()](./catalog-09-storage-communication-filesystem-and-temporary-urls-putfile)
- [putFileAs()](./catalog-09-storage-communication-filesystem-and-temporary-urls-putfileas)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/09-storage-communication/filesystem-and-temporary-urls.md`.
- Bài nguồn: **Filesystem và temporary URLs**; context: **Bảng tổng quan API / Chọn disk và ghi file**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
