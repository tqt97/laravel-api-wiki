---
id: catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-download
title: response()->download()
summary: "Tra cứu response()->download(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP State
language: PHP
source: Laravel Framework 13.x / api-catalog/11-http-state-and-responses/responses-streaming-and-conditional-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-state-and-responses, response-download]
related: [catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-json, catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-redirect, catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-streamdownload]
updated: 2026-12-02
---
# response()->download()

## Bản chất

`response()->download()` là API được tách riêng từ bài **Response, streaming và conditional requests**. Context nguồn: **Bảng tổng quan API / Representation và download**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$report = Report::query()->findOrFail($id);
$this->authorize('download', $report);

return response()->download(
    Storage::disk('private')->path($report->path),
    $report->filename,
    ['X-Content-Type-Options' => 'nosniff'],
);
// Output: attachment response với filename sau khi policy/path đã được kiểm tra.
```

**Bản chất.** `download()` tạo response đọc file path qua application và đặt Content-Disposition attachment. Nó không kiểm tra authorization hoặc path safety.

**Khi dùng.** Dùng cho file private nhỏ/vừa hoặc khi bytes phải đi qua app. Với object lớn, temporary URL/CDN có thể giảm worker occupancy.

> [!IMPORTANT]
> Không ghép path từ request. Authorize resource trước khi resolve path, normalize filename và map missing file thành lỗi không lộ filesystem path.

## Khi dùng

Dùng cho file private nhỏ/vừa hoặc khi bytes phải đi qua app. Với object lớn, temporary URL/CDN có thể giảm worker occupancy.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [response()->json()](./catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-json)
- [redirect()](./catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-redirect)
- [response()->streamDownload()](./catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-streamdownload)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/11-http-state-and-responses/responses-streaming-and-conditional-requests.md`.
- Bài nguồn: **Response, streaming và conditional requests**; context: **Bảng tổng quan API / Representation và download**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
