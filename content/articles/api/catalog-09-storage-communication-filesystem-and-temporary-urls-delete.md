---
id: catalog-09-storage-communication-filesystem-and-temporary-urls-delete
title: delete()
summary: "Tra cứu delete(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Storage & Communication
language: PHP
source: Laravel Framework 13.x / api-catalog/09-storage-communication/filesystem-and-temporary-urls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, storage-communication, delete]
related: [catalog-09-storage-communication-filesystem-and-temporary-urls-storage-disk, catalog-09-storage-communication-filesystem-and-temporary-urls-put, catalog-09-storage-communication-filesystem-and-temporary-urls-putfile]
updated: 2026-12-02
---
# delete()

## Bản chất

`delete()` là API được tách riêng từ bài **Filesystem và temporary URLs**. Context nguồn: **Đọc, tải và cấp capability URL / Xóa và reconcile object**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$deleted = Storage::disk('private')->delete($document->path);

if ($deleted) {
    $document->forceFill(['path' => null])->save();
}
// Output: true khi adapter xác nhận xóa; DB chỉ được cập nhật sau kết quả storage.
```

**Bản chất.** `delete()` xóa object trên disk, không xóa domain record và không tham gia DB transaction. Failure có thể trả false hoặc throw tùy configuration/driver.

**Khi dùng.** Dùng trong cleanup flow có retry/reconciliation và audit. Với bulk delete, batch nhỏ và lưu trạng thái pending/failed.

> [!WARNING]
> Xóa object trước rồi DB update thất bại tạo record mồ côi; DB update trước rồi delete thất bại tạo object rác. Chọn thứ tự theo recovery strategy, không giả định hai hệ thống atomic.

## Khi dùng

Dùng trong cleanup flow có retry/reconciliation và audit. Với bulk delete, batch nhỏ và lưu trạng thái pending/failed.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Storage::disk()](./catalog-09-storage-communication-filesystem-and-temporary-urls-storage-disk)
- [put()](./catalog-09-storage-communication-filesystem-and-temporary-urls-put)
- [putFile()](./catalog-09-storage-communication-filesystem-and-temporary-urls-putfile)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/09-storage-communication/filesystem-and-temporary-urls.md`.
- Bài nguồn: **Filesystem và temporary URLs**; context: **Đọc, tải và cấp capability URL / Xóa và reconcile object**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
