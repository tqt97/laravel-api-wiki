---
id: catalog-02-http-security-http-client-and-responses-http-preventstrayrequests
title: Http::preventStrayRequests()
summary: "Tra cứu Http::preventStrayRequests(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, http-preventstrayrequests]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# Http::preventStrayRequests()

## Bản chất

`Http::preventStrayRequests()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Pooled/concurrent requests / `Http::fake()` và chặn network ngoài ý muốn**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Http::preventStrayRequests();
Http::fake([
    'billing.example.test/*' => Http::response(['ok' => true], 200),
]);

Http::get('https://unknown.example.test/health');
// Output: request không khớp fake bị fail ngay; test không âm thầm gọi network thật.
```

**Bản chất.** `preventStrayRequests()` đặt HTTP fake factory ở chế độ fail-closed: request không match pattern fake sẽ bị từ chối thay vì đi ra network. Nó không kiểm tra provider schema, DNS, TLS hoặc production connectivity.

**Khi dùng.** Gọi trong test suite có outbound HTTP để phát hiện URL/host chưa khai báo; kết hợp pattern hẹp và `Http::assertSent()`. Dành contract test/provider sandbox cho serialization, authentication, timeout, retry và response schema quan trọng.

> [!WARNING]
> Test ít nhất một request không match để chứng minh test fail-closed. Pattern fake quá rộng vẫn có thể che URL sai; `preventStrayRequests()` không biến fake pass thành integration proof.

## Khi dùng

Gọi trong test suite có outbound HTTP để phát hiện URL/host chưa khai báo; kết hợp pattern hẹp và `Http::assertSent()`. Dành contract test/provider sandbox cho serialization, authentication, timeout, retry và response schema quan trọng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Pooled/concurrent requests / `Http::fake()` và chặn network ngoài ý muốn**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
