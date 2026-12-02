---
id: catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-body-file-caps
title: Request/body/file caps
summary: "Tra cứu Request/body/file caps: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Security & Abuse Controls
language: PHP
source: Laravel Framework 13.x / api-catalog/24-security-abuse-controls/threat-model-and-abuse-controls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, security-abuse-controls, request-body-file-caps]
related: [catalog-24-security-abuse-controls-threat-model-and-abuse-controls-this-authorize, catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-validate, catalog-24-security-abuse-controls-threat-model-and-abuse-controls-url-temporarysignedroute]
updated: 2026-12-02
---
# Request/body/file caps

## Bản chất

`Request/body/file caps` là API được tách riêng từ bài **Threat model và abuse controls**. Context nguồn: **Cách đọc threat model / Identity và resource boundary**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Route::post('/imports', ImportController::class)
    ->middleware('throttle:imports');

// nginx/PHP/application đều đặt giới hạn body/file; job import tiếp tục có row/chunk budget riêng.
// Output: request quá lớn bị chặn trước khi chiếm memory/disk/worker không kiểm soát.
```

**Bản chất.** Body/file caps là defense-in-depth ở nhiều lớp: web server, PHP, framework, storage và worker. Một validation rule đơn lẻ không bảo vệ toàn bộ pipeline.

**Khi dùng.** Đặt limit theo operation, kiểm tra compressed/archive expansion, số file, page size, chunk size và disk quota. Ghi rõ lớp nào trả 413/422 và metric nào chứng minh cap được áp dụng.

> [!WARNING]
> Khi kiểm tra, payload lớn hơn từng cap phải bị chặn ở lớp dự kiến; archive nén nhỏ nhưng giải nén lớn và nhiều file phải không vượt storage/CPU budget.

## Khi dùng

Đặt limit theo operation, kiểm tra compressed/archive expansion, số file, page size, chunk size và disk quota. Ghi rõ lớp nào trả 413/422 và metric nào chứng minh cap được áp dụng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [$this->authorize()](./catalog-24-security-abuse-controls-threat-model-and-abuse-controls-this-authorize)
- [$request->validate()](./catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-validate)
- [URL::temporarySignedRoute()](./catalog-24-security-abuse-controls-threat-model-and-abuse-controls-url-temporarysignedroute)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/24-security-abuse-controls/threat-model-and-abuse-controls.md`.
- Bài nguồn: **Threat model và abuse controls**; context: **Cách đọc threat model / Identity và resource boundary**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
