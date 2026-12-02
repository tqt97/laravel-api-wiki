---
id: catalog-02-http-security-http-client-and-responses-pendingrequest
title: PendingRequest
summary: "Tra cứu PendingRequest: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, pendingrequest]
related: [catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson, catalog-02-http-security-http-client-and-responses-asjson]
updated: 2026-12-02
---
# PendingRequest

## Bản chất

`PendingRequest` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Bảng tổng quan API / Outgoing HTTP: xây `PendingRequest`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Illuminate\Support\Facades\Http;

$request = Http::baseUrl('https://billing.example.test')
    ->acceptJson()
    ->timeout(5);
$response = $request->get('/invoices/42');
// Output: PendingRequest giữ cấu hình; request chỉ chạy khi get() được gọi.
```

**Bản chất.** `PendingRequest` là builder giữ cấu hình cho outbound call; nó chưa phải network operation và không đại diện cho response thành công.

**Khi dùng.** Dùng để gom base URL, auth, timeout và headers của một integration; tạo instance mới khi credential hoặc tenant thay đổi.

> [!NOTE]
> `PendingRequest` chưa tạo network call nên unit test builder chỉ chứng minh cấu hình được ghép. Phải assert request ở terminal call/fake hoặc integration boundary để biết URL, header, timeout và retry thực sự đi ra như contract.

## Khi dùng

Dùng để gom base URL, auth, timeout và headers của một integration; tạo instance mới khi credential hoặc tenant thay đổi.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)
- [asJson()](./catalog-02-http-security-http-client-and-responses-asjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Bảng tổng quan API / Outgoing HTTP: xây `PendingRequest`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
