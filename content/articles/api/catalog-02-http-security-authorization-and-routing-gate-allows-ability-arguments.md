---
id: catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments
title: Gate::allows($ability, $arguments)
summary: "Tra cứu Gate::allows($ability, $arguments): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, gate-allows-ability-arguments]
related: [catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize, catalog-02-http-security-authorization-and-routing-gate-inspect]
updated: 2026-12-02
---
# Gate::allows($ability, $arguments)

## Bản chất

`Gate::allows($ability, $arguments)` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Bảng tổng quan API / Gate và Policy**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$allowed = Gate::allows('update', [$post, $tenant]);
// Output: true/false; không ném exception và không giữ policy message.
```

**Bản chất.** `Gate::allows()` trả boolean và bỏ qua message/code của `Response`; nó vẫn chạy ability/policy nhưng không tạo exception hay HTTP response. `false` không cho biết resource không tồn tại, bị cấm hay policy cố ý che bằng 404.

**Khi dùng.** Chọn API này cho nhánh nội bộ chỉ cần boolean; nếu caller cần message/code từ policy, dùng `inspect()` hoặc `authorize()` thay vì tự suy diễn từ `false`.

> [!NOTE]
> Dùng `allows()` cho quyết định nội bộ không cần lý do. Ở HTTP boundary, test riêng allowed/denied và status mong muốn; nếu caller cần message/code thì dùng `inspect()` thay vì tự map mọi `false` thành 403.

## Khi dùng

Chọn API này cho nhánh nội bộ chỉ cần boolean; nếu caller cần message/code từ policy, dùng `inspect()` hoặc `authorize()` thay vì tự suy diễn từ `false`.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Gate::denies(...)](./catalog-02-http-security-authorization-and-routing-gate-denies)
- [Gate::authorize(...)](./catalog-02-http-security-authorization-and-routing-gate-authorize)
- [Gate::inspect(...)](./catalog-02-http-security-authorization-and-routing-gate-inspect)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/authorization-and-routing.md`.
- Bài nguồn: **Authorization, route middleware và request limits**; context: **Bảng tổng quan API / Gate và Policy**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
