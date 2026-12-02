---
id: catalog-02-http-security-http-client-and-responses-collect
title: collect()
summary: "Tra cứu collect(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, collect]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# collect()

## Bản chất

`collect()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Phân loại failure trước khi map sang domain / Đọc `Illuminate\Http\Client\Response`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$raw = $response->body();
$object = $response->object();
$items = $response->collect('data');
// Output: body() trả string raw; object() trả object từ JSON; collect() trả Collection để xử lý dữ liệu dạng danh sách.
```

**Bản chất.** Ba API chọn representation khác nhau của cùng response: `body()` giữ raw bytes/string, `object()` decode JSON thành object và `collect()` decode thành Collection. Chúng không tự xác nhận status, content type hoặc schema nghiệp vụ.

**Khi dùng.** Dùng `body()` cho chữ ký/debug đã redact, `object()` cho payload có contract object rõ và `collect()` khi cần pipeline collection. Kiểm tra status/content-type trước; payload provider không đáng tin không được truyền thẳng vào domain hoặc serialize lại cho client.

> [!NOTE]
> Test body rỗng, HTML lỗi, JSON malformed, `null` và mảng/object sai shape. Nếu field bắt buộc không tồn tại, fail theo contract thay vì để `object()`/`collect()` tạo representation hợp lệ giả.

## Khi dùng

Dùng `body()` cho chữ ký/debug đã redact, `object()` cho payload có contract object rõ và `collect()` khi cần pipeline collection. Kiểm tra status/content-type trước; payload provider không đáng tin không được truyền thẳng vào domain hoặc serialize lại cho client.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
