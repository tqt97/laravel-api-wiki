---
id: catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-stream
title: response()->stream()
summary: "Tra cứu response()->stream(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP State
language: PHP
source: Laravel Framework 13.x / api-catalog/11-http-state-and-responses/responses-streaming-and-conditional-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-state-and-responses, response-stream]
related: [catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-json, catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-redirect, catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-download]
updated: 2026-12-02
---
# response()->stream()

## Bản chất

`response()->stream()` là API được tách riêng từ bài **Response, streaming và conditional requests**. Context nguồn: **Representation và download / Streaming dữ liệu lớn**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return response()->stream(function (): void {
    foreach ($this->reportLines() as $line) {
        echo $line."\n";
        if (function_exists('ob_flush')) ob_flush();
        flush();
    }
}, 200, ['Content-Type' => 'text/plain; charset=UTF-8']);
// Output: response text được phát theo chunk; client/proxy có thể vẫn buffer.
```

**Bản chất.** `stream()` phù hợp response sinh dần không nhất thiết là file download. `flush()` chỉ là hint cho PHP/web server, không phải acknowledgement client đã nhận bytes.

**Khi dùng.** Dùng cho report text/event-like output có deadline rõ. Producer phải có disconnect/timeout policy và không coi stream là durable transport.

> [!NOTE]
> Test bằng HTTP client/proxy thật để thấy buffering. Không ghi side effect không idempotent trong callback vì client disconnect có thể làm flow partial.

## Khi dùng

Dùng cho report text/event-like output có deadline rõ. Producer phải có disconnect/timeout policy và không coi stream là durable transport.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [response()->json()](./catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-json)
- [redirect()](./catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-redirect)
- [response()->download()](./catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-download)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/11-http-state-and-responses/responses-streaming-and-conditional-requests.md`.
- Bài nguồn: **Response, streaming và conditional requests**; context: **Representation và download / Streaming dữ liệu lớn**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
