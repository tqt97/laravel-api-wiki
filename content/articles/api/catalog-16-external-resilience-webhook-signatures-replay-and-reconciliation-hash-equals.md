---
id: catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-equals
title: hash_equals()
summary: "Tra cứu hash_equals(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / External Resilience
language: PHP
source: Laravel Framework 13.x / api-catalog/16-external-resilience/webhook-signatures-replay-and-reconciliation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, external-resilience, hash-equals]
related: [catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-request-getcontent, catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-hmac, catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-db-transaction]
updated: 2026-12-02
---
# hash_equals()

## Bản chất

`hash_equals()` là API được tách riêng từ bài **Webhook: xác minh chữ ký, chống replay và đối soát**. Context nguồn: **Mô hình xử lý / Xác minh payload**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
if (! hash_equals($expected, $providedSignature)) {
    abort(400, 'Invalid webhook signature');
}

// Output: request bị từ chối khi MAC không khớp mà không so sánh chuỗi theo early-exit thông thường.
```

**Bản chất.** `hash_equals()` so sánh hai string theo cách giảm timing leakage. Nó không kiểm tra timestamp, replay window, secret rotation hoặc provider identity.

**Khi dùng.** Chuẩn hóa encoding và kiểm tra format trước khi gọi; nếu provider gửi nhiều signature, thử từng signature hợp lệ trong rotation window nhưng không log chúng.

> [!WARNING]
> HMAC đúng chỉ chứng minh người giữ secret tạo payload; nó không chứng minh event còn mới hoặc nghiệp vụ được phép thực hiện.

## Khi dùng

Chuẩn hóa encoding và kiểm tra format trước khi gọi; nếu provider gửi nhiều signature, thử từng signature hợp lệ trong rotation window nhưng không log chúng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [$request->getContent()](./catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-request-getcontent)
- [hash_hmac()](./catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-hmac)
- [DB::transaction()](./catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-db-transaction)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/16-external-resilience/webhook-signatures-replay-and-reconciliation.md`.
- Bài nguồn: **Webhook: xác minh chữ ký, chống replay và đối soát**; context: **Mô hình xử lý / Xác minh payload**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
