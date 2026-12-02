---
id: catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-json
title: response()->json()
summary: "Tra cứu response()->json(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP State
language: PHP
source: Laravel Framework 13.x / api-catalog/11-http-state-and-responses/responses-streaming-and-conditional-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-state-and-responses, response-json]
related: [catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-redirect, catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-download, catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-streamdownload]
updated: 2026-12-02
---
# response()->json()

## Bản chất

`response()->json()` là API được tách riêng từ bài **Response, streaming và conditional requests**. Context nguồn: **Bảng tổng quan API / Representation và download**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return response()->json(
    ['data' => UserResource::make($user)],
    status: 200,
    headers: ['Cache-Control' => 'no-store'],
);
// Output: HTTP 200, Content-Type JSON và body có shape data ổn định.
```

**Bản chất.** JSON response serialize một representation cùng status/header. Nó không tự authorize model, không tự allowlist field và không tự quyết định cache scope.

**Khi dùng.** Dùng cho API/SPA/mobile có schema JSON rõ. Dùng Resource/DTO thay vì trả model trực tiếp để tránh hidden/appended relation hoặc field mới vô tình public.

> [!WARNING]
> `Cache-Control` phải phù hợp dữ liệu user/tenant. Test field exposure, relation loading và error shape; JSON 200 không chứng minh DB/queue side effect đã thành công.

## Khi dùng

Dùng cho API/SPA/mobile có schema JSON rõ. Dùng Resource/DTO thay vì trả model trực tiếp để tránh hidden/appended relation hoặc field mới vô tình public.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [redirect()](./catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-redirect)
- [response()->download()](./catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-download)
- [response()->streamDownload()](./catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-streamdownload)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/11-http-state-and-responses/responses-streaming-and-conditional-requests.md`.
- Bài nguồn: **Response, streaming và conditional requests**; context: **Bảng tổng quan API / Representation và download**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
