---
id: catalog-09-storage-communication-filesystem-and-temporary-urls-temporaryurl
title: temporaryUrl()
summary: "Tra cứu temporaryUrl(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Storage & Communication
language: PHP
source: Laravel Framework 13.x / api-catalog/09-storage-communication/filesystem-and-temporary-urls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, storage-communication, temporaryurl]
related: [catalog-09-storage-communication-filesystem-and-temporary-urls-storage-disk, catalog-09-storage-communication-filesystem-and-temporary-urls-put, catalog-09-storage-communication-filesystem-and-temporary-urls-putfile]
updated: 2026-12-02
---
# temporaryUrl()

## Bản chất

`temporaryUrl()` là API được tách riêng từ bài **Filesystem và temporary URLs**. Context nguồn: **Chọn disk và ghi file / Đọc, tải và cấp capability URL**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$document = Document::query()->findOrFail($id);
$this->authorize('view', $document);

$url = Storage::disk('s3')->temporaryUrl(
    $document->path,
    now()->addMinutes(5),
    ['ResponseContentDisposition' => 'attachment'],
);
// Output: signed/capability URL hết hạn sau 5 phút; tải sau đó có thể đi thẳng tới object store.
```

**Bản chất.** `temporaryUrl()` phát hành capability URL với expiry và provider signature. Application policy không tự chạy lại ở mỗi lần URL được dùng.

**Khi dùng.** Dùng cho object lớn, CDN hoặc direct download/upload. Chọn TTL ngắn nhất đủ cho use case và không đưa secret/PII vào URL.

> [!IMPORTANT]
> URL có thể bị copy trong thời gian sống. Nếu cần revoke tức thời, không phát hành capability dài; dùng application download, versioned key hoặc cơ chế revoke của provider.

## Khi dùng

Dùng cho object lớn, CDN hoặc direct download/upload. Chọn TTL ngắn nhất đủ cho use case và không đưa secret/PII vào URL.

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
