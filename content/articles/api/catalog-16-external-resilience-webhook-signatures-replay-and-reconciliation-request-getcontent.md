---
id: catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-request-getcontent
title: $request->getContent()
summary: "Tra cứu $request->getContent(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / External Resilience
language: PHP
source: Laravel Framework 13.x / api-catalog/16-external-resilience/webhook-signatures-replay-and-reconciliation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, external-resilience, request-getcontent]
related: [catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-hmac, catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-equals, catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-db-transaction]
updated: 2026-12-02
---
# $request->getContent()

## Bản chất

`$request->getContent()` là API được tách riêng từ bài **Webhook: xác minh chữ ký, chống replay và đối soát**. Context nguồn: **Mô hình xử lý / Xác minh payload**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$raw = $request->getContent();
$payload = json_decode($raw, true, flags: JSON_THROW_ON_ERROR);

// Output: payload được parse từ đúng chuỗi bytes đã nhận; raw body vẫn còn để verify/audit hash.
```

**Bản chất.** `getContent()` đọc raw request body. Chữ ký thường được tạo trên raw bytes, nên parse rồi encode lại trước khi verify có thể thay đổi whitespace, escaping hoặc thứ tự key.

**Khi dùng.** Đọc một lần ở boundary, giữ raw body đủ lâu để verify và tạo `payload_hash`; chỉ parse sau khi đã có cơ chế xác minh phù hợp với provider.

> [!IMPORTANT]
> Không dùng `$request->json()` hoặc `$request->all()` làm input ký nếu provider ký raw body.

## Khi dùng

Đọc một lần ở boundary, giữ raw body đủ lâu để verify và tạo `payload_hash`; chỉ parse sau khi đã có cơ chế xác minh phù hợp với provider.

## Khi không dùng

> [!IMPORTANT] > Không dùng `$request->json()` hoặc `$request->all()` làm input ký nếu provider ký raw body.

## API liên quan

- [hash_hmac()](./catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-hmac)
- [hash_equals()](./catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-equals)
- [DB::transaction()](./catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-db-transaction)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/16-external-resilience/webhook-signatures-replay-and-reconciliation.md`.
- Bài nguồn: **Webhook: xác minh chữ ký, chống replay và đối soát**; context: **Mô hình xử lý / Xác minh payload**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
