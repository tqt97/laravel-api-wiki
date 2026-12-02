---
id: catalog-02-http-security-http-client-and-responses-request-wantsmarkdown
title: $request->wantsMarkdown()
summary: "Tra cứu $request->wantsMarkdown(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, request-wantsmarkdown]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# $request->wantsMarkdown()

## Bản chất

`$request->wantsMarkdown()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Response trả cho client / API cards cho response contract**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$representation = $request->wantsMarkdown() ? 'markdown' : 'json';
// Output: true khi Accept ưu tiên text/markdown; kết quả chỉ chọn representation, không cấp quyền.
```

**Bản chất.** `wantsMarkdown()` là content-negotiation helper đọc `Accept` header; nó không xác minh client, không sanitize Markdown và không nên quyết định authorization/cache policy.

**Khi dùng.** Dùng để chọn giữa `response()->markdown()` và JSON khi endpoint công bố cả hai representation. Giữ fallback rõ ràng khi header thiếu/malformed và test `Accept` có nhiều media type/q-value.

> [!NOTE]
> Test `Accept` thiếu, nhiều media type, quality factor và fallback HTML/JSON/Markdown. `wantsMarkdown()` chỉ chọn representation sau khi auth đã pass; output Markdown vẫn phải escape/sanitize nội dung user-authored trước khi consumer render.

Tên file cho `download()` cần ASCII theo Symfony HttpFoundation; không truyền nguyên filename do client gửi. Chọn tên từ dữ liệu đã validate hoặc map server-side và đặt `Content-Disposition`/content type phù hợp. `response()->file()` hiển thị nội tuyến nên chỉ dùng với file được phép mở trong browser; với upload user-controlled, ưu tiên private storage, authorize trước khi resolve path và cân nhắc `Content-Disposition: attachment`/`nosniff` để giảm browser render nội dung không tin cậy.

## Khi dùng

Dùng để chọn giữa `response()->markdown()` và JSON khi endpoint công bố cả hai representation. Giữ fallback rõ ràng khi header thiếu/malformed và test `Accept` có nhiều media type/q-value.

## Khi không dùng

``` **Bản chất.** `wantsMarkdown()` là content-negotiation helper đọc `Accept` header; nó không xác minh client, không sanitize Markdown và không nên quyết định authorization/cache policy.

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
