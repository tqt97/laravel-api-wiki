---
id: catalog-09-storage-communication-filesystem-and-temporary-urls-putfileas
title: putFileAs()
summary: "Tra cứu putFileAs(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Storage & Communication
language: PHP
source: Laravel Framework 13.x / api-catalog/09-storage-communication/filesystem-and-temporary-urls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, storage-communication, putfileas]
related: [catalog-09-storage-communication-filesystem-and-temporary-urls-storage-disk, catalog-09-storage-communication-filesystem-and-temporary-urls-put, catalog-09-storage-communication-filesystem-and-temporary-urls-putfile]
updated: 2026-12-02
---
# putFileAs()

## Bản chất

`putFileAs()` là API được tách riêng từ bài **Filesystem và temporary URLs**. Context nguồn: **Bảng tổng quan API / Chọn disk và ghi file**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$path = Storage::disk('private')->putFileAs(
    'documents',
    $request->file('document'),
    $document->id.'.pdf',
);
// Output: path dùng filename application cung cấp; không lấy tên thô từ client.
```

**Bản chất.** `putFileAs()` giống `putFile()` nhưng nhận relative filename do caller quyết định. Caller chịu collision, extension, path normalization và overwrite semantics.

**Khi dùng.** Dùng khi key cần ổn định để idempotent upload hoặc tương thích object lifecycle. Tạo tên từ ID/UUID server-side.

> [!WARNING]
> Không nối trực tiếp `originalName` vào path. Reject `../`, slash ngoài policy, extension không allowlist và collision không được xử lý; filename hợp lệ không chứng minh nội dung an toàn.

## Khi dùng

Dùng khi key cần ổn định để idempotent upload hoặc tương thích object lifecycle. Tạo tên từ ID/UUID server-side.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Storage::disk()](./catalog-09-storage-communication-filesystem-and-temporary-urls-storage-disk)
- [put()](./catalog-09-storage-communication-filesystem-and-temporary-urls-put)
- [putFile()](./catalog-09-storage-communication-filesystem-and-temporary-urls-putfile)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/09-storage-communication/filesystem-and-temporary-urls.md`.
- Bài nguồn: **Filesystem và temporary URLs**; context: **Bảng tổng quan API / Chọn disk và ghi file**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
