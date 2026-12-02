---
id: catalog-02-http-security-authorization-and-routing-gate-any-arguments
title: Gate::any([...], $arguments)
summary: "Tra cứu Gate::any([...], $arguments): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, gate-any-arguments]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# Gate::any([...], $arguments)

## Bản chất

`Gate::any([...], $arguments)` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Bảng tổng quan API / Gate và Policy**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$canManage = Gate::any(['update', 'delete'], [$post, $tenant]);
// Output: true nếu ít nhất một ability pass; false khi tất cả đều deny.
```

**Bản chất.** `Gate::any()` pass nếu ít nhất một ability pass; danh sách rộng có thể mở quyền ngoài dự kiến.

**Khi dùng.** Dùng cho quyền OR giữa vài ability độc lập, ví dụ `view-own` hoặc `view-admin`. Với resource list, `any()` chỉ quyết định actor có một quyền; query vẫn phải scope từng row/tenant.

> [!NOTE]
> `any()` dừng ở boolean OR và không cho biết ability nào đã pass. Nếu cần audit lý do hoặc cần scope theo từng ability, gọi policy/service riêng thay vì dùng một ability rộng.

## Khi dùng

Dùng cho quyền OR giữa vài ability độc lập, ví dụ `view-own` hoặc `view-admin`. Với resource list, `any()` chỉ quyết định actor có một quyền; query vẫn phải scope từng row/tenant.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Gate::allows($ability, $arguments)](./catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments)
- [Gate::denies(...)](./catalog-02-http-security-authorization-and-routing-gate-denies)
- [Gate::authorize(...)](./catalog-02-http-security-authorization-and-routing-gate-authorize)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/authorization-and-routing.md`.
- Bài nguồn: **Authorization, route middleware và request limits**; context: **Bảng tổng quan API / Gate và Policy**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
