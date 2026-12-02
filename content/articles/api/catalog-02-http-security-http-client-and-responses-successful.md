---
id: catalog-02-http-security-http-client-and-responses-successful
title: successful()
summary: "Tra cứu successful(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, successful]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# successful()

## Bản chất

`successful()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Phân loại failure trước khi map sang domain / Đọc `Illuminate\Http\Client\Response`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$accepted = $response->successful();
// Output: true cho status 2xx; body vẫn cần validate schema.
```

**Bản chất.** `successful()` chỉ kiểm tra status 2xx; nó không chứng minh payload đúng schema hoặc nghiệp vụ đã hoàn tất.

**Khi dùng.** Dùng trước khi parse payload; status 202 vẫn có thể chỉ là accepted, chưa phải completed.

> [!NOTE]
> `successful()` chỉ nói status nằm trong nhóm 2xx. Với `202`, hãy đọc operation ID/status URL và chuyển sang polling/queue; đừng phát hành resource downstream như thể tác vụ đã hoàn tất.

## Khi dùng

Dùng trước khi parse payload; status 202 vẫn có thể chỉ là accepted, chưa phải completed.

## Khi không dùng

Với `202`, hãy đọc operation ID/status URL và chuyển sang polling/queue; đừng phát hành resource downstream như thể tác vụ đã hoàn tất.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Phân loại failure trước khi map sang domain / Đọc `Illuminate\Http\Client\Response`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
