---
id: catalog-06-first-party-packages-cashier-billing-noprorate-swap
title: noProrate()->swap
summary: "Tra cứu noProrate()->swap: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/cashier-billing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, noprorate-swap]
related: [catalog-06-first-party-packages-cashier-billing-newsubscription-create, catalog-06-first-party-packages-cashier-billing-invoice, catalog-06-first-party-packages-cashier-billing-invoices]
updated: 2026-12-02
---
# noProrate()->swap

## Bản chất

`noProrate()->swap` là API được tách riêng từ bài **Cashier Billing: subscription, checkout và webhook reconciliation**. Context nguồn: **Bảng tổng quan API / Chọn Cashier Stripe hay Paddle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$subscription = $user->subscription('default');

$subscription->noProrate()->swap('price_premium_monthly');

// Output: provider đổi price mà không tạo proration invoice cho phần thời gian còn lại.
```

**Bản chất.** Không trộn trait, webhook route hay migration giữa hai package. Chọn theo provider/contract tài khoản, quốc gia, tax/checkout flow và nhu cầu vận hành; chuyển provider là migration dữ liệu/billing riêng, không phải chỉ đổi `driver`.

**Khi dùng.** Dùng khi business muốn đổi plan nhưng không tính credit/debit giữa kỳ. Xác nhận provider price, currency, tax và entitlement mapping; webhook vẫn là nguồn đồng bộ trạng thái cuối cùng.

> [!NOTE]
> Khi kiểm tra, provider price đổi đúng nhưng không tạo proration charge; local entitlement chỉ đổi sau webhook/reconciliation.

## Khi dùng

Dùng khi business muốn đổi plan nhưng không tính credit/debit giữa kỳ. Xác nhận provider price, currency, tax và entitlement mapping; webhook vẫn là nguồn đồng bộ trạng thái cuối cùng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [newSubscription()->create()](./catalog-06-first-party-packages-cashier-billing-newsubscription-create)
- [invoice()](./catalog-06-first-party-packages-cashier-billing-invoice)
- [invoices()](./catalog-06-first-party-packages-cashier-billing-invoices)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/cashier-billing.md`.
- Bài nguồn: **Cashier Billing: subscription, checkout và webhook reconciliation**; context: **Bảng tổng quan API / Chọn Cashier Stripe hay Paddle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
