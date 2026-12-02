---
id: catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-304-not-modified
title: 304 Not Modified
summary: "Tra cứu 304 Not Modified: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP State
language: PHP
source: Laravel Framework 13.x / api-catalog/11-http-state-and-responses/responses-streaming-and-conditional-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-state-and-responses, 304-not-modified]
related: [catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-json, catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-redirect, catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-download]
updated: 2026-12-02
---
# 304 Not Modified

## Bản chất

`304 Not Modified` là API được tách riêng từ bài **Response, streaming và conditional requests**. Context nguồn: **Streaming dữ liệu lớn / Conditional requests**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$etag = '"order-'.$order->id.'-'.$order->updated_at->getTimestamp().'"';

if (trim($request->header('If-None-Match', '')) === $etag) {
    return response('', 304)->header('ETag', $etag);
}

return response()->json(['data' => $order->only(['id', 'status'])])
    ->header('ETag', $etag)
    ->header('Cache-Control', 'private, max-age=60');
// Output: validator match -> 304 không body; miss -> 200 JSON có ETag.
```

**Bản chất.** Server so sánh request validator với ETag của đúng representation. Match trả 304 không body; miss trả representation và validator mới.

**Khi dùng.** Dùng để giảm body transfer khi client/cache đã có representation. ETag phải đổi khi representation đổi, không chỉ khi row đổi nếu transformer phụ thuộc context.

> [!IMPORTANT]
> Dữ liệu theo user/tenant phải dùng `private` hoặc cache key scope tương ứng. ETag không biến private response thành shared-safe response và không thay authorization.

## Khi dùng

Dùng để giảm body transfer khi client/cache đã có representation. ETag phải đổi khi representation đổi, không chỉ khi row đổi nếu transformer phụ thuộc context.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [response()->json()](./catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-json)
- [redirect()](./catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-redirect)
- [response()->download()](./catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-download)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/11-http-state-and-responses/responses-streaming-and-conditional-requests.md`.
- Bài nguồn: **Response, streaming và conditional requests**; context: **Streaming dữ liệu lớn / Conditional requests**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
