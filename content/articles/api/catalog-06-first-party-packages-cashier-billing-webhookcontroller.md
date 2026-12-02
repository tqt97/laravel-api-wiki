---
id: catalog-06-first-party-packages-cashier-billing-webhookcontroller
title: WebhookController
summary: "Tra cứu WebhookController: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/cashier-billing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, webhookcontroller]
related: [catalog-06-first-party-packages-cashier-billing-noprorate-swap, catalog-06-first-party-packages-cashier-billing-newsubscription-create, catalog-06-first-party-packages-cashier-billing-invoice]
updated: 2026-12-02
---
# WebhookController

## Bản chất

`WebhookController` là API được tách riêng từ bài **Cashier Billing: subscription, checkout và webhook reconciliation**. Context nguồn: **Bảng tổng quan API / Chọn Cashier Stripe hay Paddle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Route::post('/billing/webhook', [WebhookController::class, 'handleWebhook']);
// Output: webhook chỉ được xử lý sau signature verification; duplicate/out-of-order event phải đi qua idempotent handler.
```

**Bản chất.** Cashier webhook controller nhận provider event sau khi middleware verify signature và đồng bộ package state. Nó không biến webhook delivery thành exactly-once hoặc đảm bảo event order.

**Khi dùng.** Dùng package controller/route contract làm ingestion boundary, rồi phát application event/reconciliation job hẹp cho side effect nội bộ.

> [!WARNING]
> Khi kiểm tra, event trùng không lặp side effect và event cũ không ghi đè trạng thái mới; lưu event receipt khi cần audit/replay và không log raw signature/payload chứa PII.

| Nhu cầu | Cashier Stripe | Cashier Paddle |
| --- | --- | --- |
| Tích hợp provider | Stripe Billing, Customer, Price, Invoice, PaymentIntent | Paddle Billing; Cashier Paddle 2.x không phải Paddle Classic |
| Subscription lifecycle | Trial, quantity, multi-product, swap/proration, invoices, metered usage | Trial, quantity, multi-product, pause/resume, price preview, transaction |
| Đổi plan | `swap`, `noProrate()->swap`, `swapAndInvoice` | `swap`, Paddle transaction/checkout flow theo API hiện hành |
| Webhook | Cashier middleware xác minh Stripe signature | Cashier middleware xác minh Paddle signature |

Không trộn trait, webhook route hay migration giữa hai package. Chọn theo provider/contract tài khoản, quốc gia, tax/checkout flow và nhu cầu vận hành; chuyển provider là migration dữ liệu/billing riêng, không phải chỉ đổi `driver`.

## Khi dùng

Dùng package controller/route contract làm ingestion boundary, rồi phát application event/reconciliation job hẹp cho side effect nội bộ.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [noProrate()->swap](./catalog-06-first-party-packages-cashier-billing-noprorate-swap)
- [newSubscription()->create()](./catalog-06-first-party-packages-cashier-billing-newsubscription-create)
- [invoice()](./catalog-06-first-party-packages-cashier-billing-invoice)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/cashier-billing.md`.
- Bài nguồn: **Cashier Billing: subscription, checkout và webhook reconciliation**; context: **Bảng tổng quan API / Chọn Cashier Stripe hay Paddle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
