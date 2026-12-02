---
id: catalog-02-http-security-authorization-and-routing-gate-denies
title: Gate::denies(...)
summary: "Tra cứu Gate::denies(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, gate-denies]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-authorize, catalog-02-http-security-authorization-and-routing-gate-inspect]
updated: 2026-12-02
---
# Gate::denies(...)

## Bản chất

`Gate::denies(...)` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Bảng tổng quan API / Gate và Policy**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$denied = Gate::denies('update', [$post, $tenant]);
// Output: true khi ability bị từ chối; là phép phủ định của allows().
```

**Bản chất.** `Gate::denies()` trả `true` khi ability bị từ chối và `false` khi được phép; nó không ném exception và không tự tạo HTTP response.

**Khi dùng.** Dùng khi flow có nhánh fallback rõ ràng, chẳng hạn bỏ qua một nút UI hoặc chọn provider khác. Không dùng `denies()` như một phép kiểm tra resource tồn tại; giữ response mapping ở controller/policy boundary.

> [!NOTE]
> `denies()` không phân biệt 403, 404 hay policy message. Nếu kết quả denial ảnh hưởng audit hoặc response contract, giữ `Response` bằng `inspect()` và ghi decision nội bộ thay vì chỉ lưu boolean.

## Khi dùng

Dùng khi flow có nhánh fallback rõ ràng, chẳng hạn bỏ qua một nút UI hoặc chọn provider khác. Không dùng `denies()` như một phép kiểm tra resource tồn tại; giữ response mapping ở controller/policy boundary.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Gate::allows($ability, $arguments)](./catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments)
- [Gate::authorize(...)](./catalog-02-http-security-authorization-and-routing-gate-authorize)
- [Gate::inspect(...)](./catalog-02-http-security-authorization-and-routing-gate-inspect)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/authorization-and-routing.md`.
- Bài nguồn: **Authorization, route middleware và request limits**; context: **Bảng tổng quan API / Gate và Policy**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
