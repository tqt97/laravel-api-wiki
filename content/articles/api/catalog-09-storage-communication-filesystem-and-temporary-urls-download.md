---
id: catalog-09-storage-communication-filesystem-and-temporary-urls-download
title: download()
summary: "Tra cứu download(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Storage & Communication
language: PHP
source: Laravel Framework 13.x / api-catalog/09-storage-communication/filesystem-and-temporary-urls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, storage-communication, download]
related: [catalog-09-storage-communication-filesystem-and-temporary-urls-storage-disk, catalog-09-storage-communication-filesystem-and-temporary-urls-put, catalog-09-storage-communication-filesystem-and-temporary-urls-putfile]
updated: 2026-12-02
---
# download()

## Bản chất

`download()` là API được tách riêng từ bài **Filesystem và temporary URLs**. Context nguồn: **Chọn disk và ghi file / Đọc, tải và cấp capability URL**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$document = Document::query()->findOrFail($id);
$this->authorize('view', $document);

return Storage::disk('private')->download(
    $document->path,
    $document->original_name,
    ['Content-Type' => $document->mime_type],
);
// Output: HTTP attachment response; authorization xảy ra trước khi adapter đọc object.
```

**Bản chất.** `download()` tạo response `Content-Disposition: attachment` và đọc object qua application. Nó phù hợp khi cần kiểm soát policy, headers hoặc audit tại request.

**Khi dùng.** Dùng cho file private nhỏ/vừa hoặc khi bytes phải đi qua application. File lớn nên cân nhắc signed URL/CDN để không giữ worker lâu.

> [!WARNING]
> `findOrFail()` chỉ chứng minh record tồn tại, không chứng minh object còn tồn tại. Map missing object thành lỗi rõ ràng và tránh trả path/provider error chứa thông tin nội bộ.

## Khi dùng

Dùng cho file private nhỏ/vừa hoặc khi bytes phải đi qua application. File lớn nên cân nhắc signed URL/CDN để không giữ worker lâu.

## Khi không dùng

Map missing object thành lỗi rõ ràng và tránh trả path/provider error chứa thông tin nội bộ.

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
