---
id: catalog-06-first-party-packages-cashier-billing-invoices
title: invoices()
summary: "Tra cứu invoices(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/cashier-billing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, invoices]
related: [catalog-06-first-party-packages-cashier-billing-noprorate-swap, catalog-06-first-party-packages-cashier-billing-newsubscription-create, catalog-06-first-party-packages-cashier-billing-invoice]
updated: 2026-12-02
---
# invoices()

## Bản chất

`invoices()` là API được tách riêng từ bài **Cashier Billing: subscription, checkout và webhook reconciliation**. Context nguồn: **Bảng tổng quan API / Chọn Cashier Stripe hay Paddle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$latest = $user->subscription('default')?->latestInvoice();
$history = $user->invoices();
// Output: đọc invoice projection/provider result; không đồng nghĩa app đã có immutable accounting ledger.
```

**Bản chất.** `invoice()`/`invoices()` phục vụ đọc hóa đơn theo provider/Cashier contract. Pagination, currency, tax và status semantics thuộc provider; local subscription table không phải toàn bộ invoice history.

**Khi dùng.** Dùng cho UI billing hoặc reconciliation read model. Với accounting/compliance, lưu ledger riêng và map provider invoice ID/receipt.

> [!NOTE]
> Khi kiểm tra, invoice ngoài tenant/user scope không được trả; provider pagination/temporary failure phải có fallback thay vì biến empty response thành “không có hóa đơn”.

## Khi dùng

Dùng cho UI billing hoặc reconciliation read model. Với accounting/compliance, lưu ledger riêng và map provider invoice ID/receipt.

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
