---
id: catalog-02-http-security-authorization-and-routing-input
title: input()
summary: "Tra cứu input(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, input]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# input()

## Bản chất

`input()` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Route metadata trên Laravel 13 / Signed URLs**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$sort = $request->input('sort', 'created_at');
// Output: đọc value từ input bag hợp nhất; default `created_at` dùng khi key không tồn tại.
```

**Bản chất.** `input()` đọc từ input bag hợp nhất nên body/query có thể che khuất giả định về nguồn dữ liệu; nó không cho biết field đến từ route, JSON body hay query string.

**Khi dùng.** Dùng cho field client tùy chọn sau khi đã xác định source và validate. Với resource identity hoặc signed action, dùng `route()`/binding/query đã ký để body không thể đổi đối tượng được authorize.

> [!NOTE]
> Trong signed action, đừng để body/query key cùng tên ghi đè route parameter đã được ký. Đọc resource identity từ `route()` hoặc binding server-side, rồi mới dùng `input()` cho các option không quyết định đối tượng hay quyền.

## Khi dùng

Dùng cho field client tùy chọn sau khi đã xác định source và validate. Với resource identity hoặc signed action, dùng `route()`/binding/query đã ký để body không thể đổi đối tượng được authorize.

## Khi không dùng

> [!NOTE] > Trong signed action, đừng để body/query key cùng tên ghi đè route parameter đã được ký.

## API liên quan

- [Gate::allows($ability, $arguments)](./catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments)
- [Gate::denies(...)](./catalog-02-http-security-authorization-and-routing-gate-denies)
- [Gate::authorize(...)](./catalog-02-http-security-authorization-and-routing-gate-authorize)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/authorization-and-routing.md`.
- Bài nguồn: **Authorization, route middleware và request limits**; context: **Route metadata trên Laravel 13 / Signed URLs**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
