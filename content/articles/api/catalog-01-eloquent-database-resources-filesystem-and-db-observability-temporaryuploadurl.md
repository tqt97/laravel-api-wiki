---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-temporaryuploadurl
title: temporaryUploadUrl(...)
summary: "Tra cứu temporaryUploadUrl(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, temporaryuploadurl]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# temporaryUploadUrl(...)

## Bản chất

`temporaryUploadUrl(...)` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **JSON:API Resources Laravel 13 / Storage facade: upload/download an toàn**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
['url' => $url, 'headers' => $headers] = Storage::disk('s3')->temporaryUploadUrl(
    $path, now()->addMinutes(10), ['ContentType' => 'application/pdf'],
);
// Output: client upload trực tiếp theo URL/headers; server vẫn phải xác nhận object sau upload.
```

**Bản chất.** `temporaryUploadUrl()` cấp endpoint/headers để client upload trực tiếp; finalize vẫn phải verify object server-side.

**Khi dùng.** Dùng cho download/upload trực tiếp có hạn; không coi signed URL là policy thay thế.

> [!IMPORTANT]
> Finalize upload phải kiểm tra owner, content length/type, checksum và object key; upload thành công qua signed URL chưa chứng minh object hợp lệ trong domain.


| `API` | Output/side effect | Ghi chú |
| `---` | --- | --- |
| `Storage::disk($name)` | Filesystem adapter | Chọn disk rõ ràng; private/public là security policy, không chỉ config tiện lợi |
| `put($path, $contents)` | Boolean | Ghi nội dung; string lớn có thể chiếm memory |
| `putFile($dir, $uploadedFile)` | Path hoặc false | Tạo tên ngẫu nhiên do framework; kiểm tra disk visibility/quota |
| `putFileAs($dir, $file, $name)` | Path hoặc false | Tên do app chọn; sanitize/whitelist, không ghép path từ input |
| `readStream($path)` / `writeStream($path, $resource)` | Resource/boolean tùy operation | Dùng cho nội dung lớn; đóng stream và xử lý partial failure |
| `temporaryUrl($path, $expiration)` | URL có hạn | Không thay authorization trước lúc cấp URL; URL có thể được chia sẻ tới khi hết hạn |
| `temporaryUploadUrl(...)` | URL + headers theo driver hỗ trợ | Kiểm tra disk/provider support, key scope, content type/size và callback finalize |
| `copyToDisk($disk, $path, $newPath)` (Laravel 13) | Boolean; stream file sang disk khác | Không tải toàn file vào PHP memory; không tạo transaction liên-disk |
| `moveToDisk($disk, $path, $newPath)` (Laravel 13) | Boolean; copy rồi xóa nguồn khi copy thành công | Có thể để lại hai bản nếu process dừng sau copy trước khi xóa; retry/reconcile theo business key |
| `download($path, $name)` | Streamed response | Kiểm tra quyền sở hữu/tenant trước khi trả file |
| `exists` / `missing` / `size` / `mimeType` | Metadata | Filesystem remote latency và consistency phụ thuộc driver |
| `delete($paths)` | Boolean | Xóa object ngoài DB; cần retry/orphan cleanup strategy |

Upload an toàn cần giới hạn ở reverse proxy và app, validate content/MIME/size, sinh object key server-side, private default, quota và scan nếu domain cần. Database transaction không thể rollback object store. Pattern thường dùng: ghi object tạm → commit metadata → finalize/move, hoặc ghi metadata state pending rồi retry/cleanup.


Temporary URL chỉ nên được cấp sau authorization; sau khi cấp, người nhận có thể dùng nó đến khi hết hạn. Tên option và khả năng ký URL tùy adapter (thường S3; local nếu cấu hình hỗ trợ), vì vậy kiểm tra driver thật.

Với direct upload lên storage, dùng temporary URL thay vì proxy file lớn qua PHP khi kiến trúc cho phép:


Temporary upload URL chỉ được một số driver hỗ trợ. Coi URL là bearer capability: giới hạn expiry, key, content type và quyền ghi; client phải gửi đúng headers trả về. Sau upload, server vẫn cần xác minh object tồn tại, size/content thực tế, malware policy và quyền finalize trước khi gắn file vào domain record.

> [!NOTE]
> Upload trực tiếp cần verify object sau upload: size, MIME, checksum và quyền finalize.

## Khi dùng

Dùng cho download/upload trực tiếp có hạn; không coi signed URL là policy thay thế.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [new UserResource($model)](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model)
- [toArray()](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray)
- [Resource::collection($models)](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md`.
- Bài nguồn: **Resource, Filesystem và chẩn đoán truy vấn**; context: **JSON:API Resources Laravel 13 / Storage facade: upload/download an toàn**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
