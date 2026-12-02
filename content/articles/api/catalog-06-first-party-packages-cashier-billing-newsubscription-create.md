---
id: catalog-06-first-party-packages-cashier-billing-newsubscription-create
title: newSubscription()->create()
summary: "Tra cứu newSubscription()->create(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/cashier-billing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, newsubscription-create]
related: [catalog-06-first-party-packages-cashier-billing-noprorate-swap, catalog-06-first-party-packages-cashier-billing-invoice, catalog-06-first-party-packages-cashier-billing-invoices]
updated: 2026-12-02
---
# newSubscription()->create()

## Bản chất

`newSubscription()->create()` là API được tách riêng từ bài **Cashier Billing: subscription, checkout và webhook reconciliation**. Context nguồn: **Bảng tổng quan API / Chọn Cashier Stripe hay Paddle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$subscription = $user->newSubscription('default', $priceId)->create($paymentMethodId);
// Output: provider customer/subscription được tạo hoặc exception payment; entitlement chưa nên coi là durable trước webhook.
```

**Bản chất.** `newSubscription()->create()` tạo subscription provider và ghi projection Cashier. Payment failure, SCA, duplicate request và customer state có thể làm flow không hoàn tất.

**Khi dùng.** Dùng sau khi server đã allowlist price/payment method và có idempotency strategy. Để webhook/reconciliation quyết định trạng thái cuối cùng.

> [!WARNING]
> Khi kiểm tra, retry không tạo hai subscription cho cùng intent; local row và provider state phải reconcile khi response timeout sau khi provider đã tạo charge.

## Khi dùng

Dùng sau khi server đã allowlist price/payment method và có idempotency strategy. Để webhook/reconciliation quyết định trạng thái cuối cùng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [noProrate()->swap](./catalog-06-first-party-packages-cashier-billing-noprorate-swap)
- [invoice()](./catalog-06-first-party-packages-cashier-billing-invoice)
- [invoices()](./catalog-06-first-party-packages-cashier-billing-invoices)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/cashier-billing.md`.
- Bài nguồn: **Cashier Billing: subscription, checkout và webhook reconciliation**; context: **Bảng tổng quan API / Chọn Cashier Stripe hay Paddle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
