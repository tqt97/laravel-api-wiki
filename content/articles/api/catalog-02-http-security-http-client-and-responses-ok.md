---
id: catalog-02-http-security-http-client-and-responses-ok
title: ok()
summary: "Tra cứu ok(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, ok]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# ok()

## Bản chất

`ok()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Phân loại failure trước khi map sang domain / Đọc `Illuminate\Http\Client\Response`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$isOk = $response->ok();
// Output: true chỉ khi status chính xác là 200.
```

**Bản chất.** `ok()` hẹp hơn `successful()`: chỉ status chính xác 200 mới pass, nên 201 Created, 202 Accepted và 204 No Content đều trả `false`. Nó không đọc body để quyết định “thành công”.

**Khi dùng.** Dùng khi provider contract yêu cầu đúng 200; dùng `successful()` nếu mọi 2xx đều được chấp nhận.

> [!NOTE]
> Chọn predicate theo status contract của provider và test 200/201/202/204. Đừng dùng `ok()` cho endpoint async chỉ vì response không ném exception.

## Khi dùng

Dùng khi provider contract yêu cầu đúng 200; dùng `successful()` nếu mọi 2xx đều được chấp nhận.

## Khi không dùng

Đừng dùng `ok()` cho endpoint async chỉ vì response không ném exception.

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
