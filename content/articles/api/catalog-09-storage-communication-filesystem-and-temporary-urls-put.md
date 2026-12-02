---
id: catalog-09-storage-communication-filesystem-and-temporary-urls-put
title: put()
summary: "Tra cứu put(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Storage & Communication
language: PHP
source: Laravel Framework 13.x / api-catalog/09-storage-communication/filesystem-and-temporary-urls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, storage-communication, put]
related: [catalog-09-storage-communication-filesystem-and-temporary-urls-storage-disk, catalog-09-storage-communication-filesystem-and-temporary-urls-putfile, catalog-09-storage-communication-filesystem-and-temporary-urls-putfileas]
updated: 2026-12-02
---
# put()

## Bản chất

`put()` là API được tách riêng từ bài **Filesystem và temporary URLs**. Context nguồn: **Bảng tổng quan API / Chọn disk và ghi file**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$written = Storage::disk('private')->put(
    'reports/2026-11.csv',
    $csvStream,
);
// Output: true khi adapter ghi thành công; false hoặc exception tùy throw/failure configuration.
```

**Bản chất.** `put()` nhận string/bytes hoặc stream và ghi vào path đã chỉ định. Semantics overwrite, exception và memory phụ thuộc adapter/configuration.

**Khi dùng.** Dùng khi application đã kiểm soát nội dung và object key. Với payload lớn, truyền stream thay vì đọc toàn bộ file vào memory.

> [!NOTE]
> Test overwrite policy, stream position, write failure và kích thước payload trên driver production. `true` chỉ chứng minh adapter chấp nhận write, chưa chứng minh DB record đã được cập nhật.

## Khi dùng

Dùng khi application đã kiểm soát nội dung và object key. Với payload lớn, truyền stream thay vì đọc toàn bộ file vào memory.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Storage::disk()](./catalog-09-storage-communication-filesystem-and-temporary-urls-storage-disk)
- [putFile()](./catalog-09-storage-communication-filesystem-and-temporary-urls-putfile)
- [putFileAs()](./catalog-09-storage-communication-filesystem-and-temporary-urls-putfileas)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/09-storage-communication/filesystem-and-temporary-urls.md`.
- Bài nguồn: **Filesystem và temporary URLs**; context: **Bảng tổng quan API / Chọn disk và ghi file**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
