---
id: catalog-02-http-security-http-client-and-responses-response-streamdownload-callback-name
title: response()->streamDownload($callback, $name)
summary: "Tra cứu response()->streamDownload($callback, $name): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, response-streamdownload-callback-name]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# response()->streamDownload($callback, $name)

## Bản chất

`response()->streamDownload($callback, $name)` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Response trả cho client / API cards cho response contract**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return response()->streamDownload(function (): void {
    foreach (Order::cursor() as $order) {
        echo $order->id.','.$order->total."\n";
    }
}, 'orders.csv');
// Output: bytes được gửi dần, không dựng toàn bộ export trong memory.
```

**Bản chất.** `streamDownload()` phát bytes qua callback; sau khi headers/bytes đã gửi, exception không thể đổi response thành JSON lỗi.

**Khi dùng.** Dùng cho export lớn; query theo chunk/cursor, xử lý client disconnect và không giữ toàn bộ dataset trong memory.

> [!NOTE]
> Khi callback ném exception hoặc client ngắt kết nối sau khi đã gửi bytes, response không thể quay lại thành JSON lỗi và export không tự resume. Với file cần tải lại hoặc audit được, ghi export job/state trước rồi phát file từ artifact đã hoàn tất.

## Khi dùng

Dùng cho export lớn; query theo chunk/cursor, xử lý client disconnect và không giữ toàn bộ dataset trong memory.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Response trả cho client / API cards cho response contract**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
