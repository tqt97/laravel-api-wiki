---
id: catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-hmac
title: hash_hmac()
summary: "Tra cứu hash_hmac(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / External Resilience
language: PHP
source: Laravel Framework 13.x / api-catalog/16-external-resilience/webhook-signatures-replay-and-reconciliation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, external-resilience, hash-hmac]
related: [catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-request-getcontent, catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-equals, catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-db-transaction]
updated: 2026-12-02
---
# hash_hmac()

## Bản chất

`hash_hmac()` là API được tách riêng từ bài **Webhook: xác minh chữ ký, chống replay và đối soát**. Context nguồn: **Mô hình xử lý / Xác minh payload**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$signed = $timestamp.'.'.$raw;
$expected = hash_hmac(
    'sha256',
    $signed,
    config('services.provider.webhook_secret'),
);

// Output: tạo MAC hex từ timestamp + raw body; format phải khớp tài liệu provider.
```

**Bản chất.** `hash_hmac()` tạo message authentication code từ secret và message. Algorithm, encoding hex/base64, prefix và canonical message là contract của provider, không được tự đoán.

**Khi dùng.** Secret lấy từ config/secret manager, không hard-code trong controller. Tách parser header provider-specific khỏi service verify để dễ test rotation và nhiều signature version.

> [!IMPORTANT]
> Khi kiểm tra, cùng một `timestamp` và raw body phải tạo đúng cùng MAC; chỉ cần đổi một byte whitespace hoặc dùng nhầm hex/base64 là verify phải fail. Secret rotation phải thử secret cũ trong thời gian chuyển tiếp có giới hạn.

## Khi dùng

Secret lấy từ config/secret manager, không hard-code trong controller. Tách parser header provider-specific khỏi service verify để dễ test rotation và nhiều signature version.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [$request->getContent()](./catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-request-getcontent)
- [hash_equals()](./catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-equals)
- [DB::transaction()](./catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-db-transaction)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/16-external-resilience/webhook-signatures-replay-and-reconciliation.md`.
- Bài nguồn: **Webhook: xác minh chữ ký, chống replay và đối soát**; context: **Mô hình xử lý / Xác minh payload**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
