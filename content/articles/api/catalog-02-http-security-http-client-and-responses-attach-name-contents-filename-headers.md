---
id: catalog-02-http-security-http-client-and-responses-attach-name-contents-filename-headers
title: attach($name, $contents, $filename, $headers)
summary: "Tra cứu attach($name, $contents, $filename, $headers): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, attach-name-contents-filename-headers]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# attach($name, $contents, $filename, $headers)

## Bản chất

`attach($name, $contents, $filename, $headers)` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Bảng tổng quan API / Outgoing HTTP: xây `PendingRequest`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$stream = fopen($privatePath, 'rb');

try {
    $response = Http::attach('document', $stream, 'document.pdf', [
        'Content-Type' => 'application/pdf',
    ])->post($endpoint, ['case_id' => $caseId]);
} finally {
    fclose($stream);
}
// Output: multipart request gửi file theo stream; file path không xuất hiện trong request payload.
```

**Bản chất.** `attach()` tạo multipart part từ string hoặc resource; nó không kiểm tra ownership, MIME thật, kích thước hay virus của file. Resource và lifecycle đóng stream thuộc caller.

**Khi dùng.** Dùng cho upload multipart, ưu tiên stream với file lớn và filename do server allowlist/canonicalize. Validate/quarantine file trước khi gửi; không cho client quyết định local path hoặc header tùy ý.

> [!WARNING]
> Test stream lỗi giữa chừng, file vượt giới hạn, filename chứa path traversal và provider trả 4xx sau khi đã nhận một phần body. Upload retry chỉ an toàn khi provider có idempotency/reconciliation; multipart không tự tạo guarantee “chưa có file nào được tạo”.

Laravel HTTP Client **không tự ném exception chỉ vì status 4xx/5xx**. Kiểm tra status hoặc gọi `throw()` nếu boundary muốn exception. Lỗi connection/timeout là exception riêng.

## Khi dùng

Dùng cho upload multipart, ưu tiên stream với file lớn và filename do server allowlist/canonicalize. Validate/quarantine file trước khi gửi; không cho client quyết định local path hoặc header tùy ý.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Bảng tổng quan API / Outgoing HTTP: xây `PendingRequest`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
