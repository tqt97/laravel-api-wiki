---
id: catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-streamdownload
title: response()->streamDownload()
summary: "Tra cứu response()->streamDownload(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP State
language: PHP
source: Laravel Framework 13.x / api-catalog/11-http-state-and-responses/responses-streaming-and-conditional-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-state-and-responses, response-streamdownload]
related: [catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-json, catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-redirect, catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-download]
updated: 2026-12-02
---
# response()->streamDownload()

## Bản chất

`response()->streamDownload()` là API được tách riêng từ bài **Response, streaming và conditional requests**. Context nguồn: **Representation và download / Streaming dữ liệu lớn**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return response()->streamDownload(function (): void {
    $handle = fopen('php://output', 'wb');
    fputcsv($handle, ['id', 'status']);
    foreach (Order::query()->lazyById(500) as $order) {
        fputcsv($handle, [$order->id, $order->status]);
    }
    fclose($handle);
}, 'orders.csv', ['Content-Type' => 'text/csv; charset=UTF-8']);
// Output: bytes được sinh từng phần với Content-Disposition attachment.
```

**Bản chất.** `streamDownload()` chạy callback khi response được gửi và thêm semantics download file. Nó không làm source lazy: query phải dùng lazy/cursor/chunk, không `get()` toàn bộ trước callback.

**Khi dùng.** Dùng export lớn không cần lưu artifact trước. Đặt memory/time limit và xác định behavior khi client disconnect.

> [!WARNING]
> Proxy/PHP-FPM có thể buffer; disconnect có thể xảy ra sau khi side effect/DB read đã chạy một phần. Nếu cần resume/retry, tạo artifact trước rồi dùng download/signed URL.

## Khi dùng

Dùng export lớn không cần lưu artifact trước. Đặt memory/time limit và xác định behavior khi client disconnect.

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
