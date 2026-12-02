---
id: catalog-02-http-security-authorization-and-routing-gate-authorize
title: Gate::authorize(...)
summary: "Tra cứu Gate::authorize(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, gate-authorize]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-inspect]
updated: 2026-12-02
---
# Gate::authorize(...)

## Bản chất

`Gate::authorize(...)` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Bảng tổng quan API / Gate và Policy**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Gate::authorize('update', [$post, $tenant]);
// Output: tiếp tục khi được phép; ném AuthorizationException khi bị từ chối.
```

**Bản chất.** `Gate::authorize()` ném `AuthorizationException` ngay khi ability bị từ chối; exception handler mới quyết định 403/JSON envelope. Nó không filter collection, khóa transaction hay thay thế tenant scope trong query.

**Khi dùng.** Dùng ở boundary phải chặn thao tác ngay; để exception handler giữ semantics 403 thay vì tự bắt mọi denial.

> [!NOTE]
> Gọi trước mutation hoặc serialize resource. Nếu bắt exception để trả response riêng, giữ nguyên audit/status contract; không biến mọi denial thành 404 chỉ để che lỗi mà không có policy chủ đích.

## Khi dùng

Dùng ở boundary phải chặn thao tác ngay; để exception handler giữ semantics 403 thay vì tự bắt mọi denial.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Gate::allows($ability, $arguments)](./catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments)
- [Gate::denies(...)](./catalog-02-http-security-authorization-and-routing-gate-denies)
- [Gate::inspect(...)](./catalog-02-http-security-authorization-and-routing-gate-inspect)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/authorization-and-routing.md`.
- Bài nguồn: **Authorization, route middleware và request limits**; context: **Bảng tổng quan API / Gate và Policy**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
