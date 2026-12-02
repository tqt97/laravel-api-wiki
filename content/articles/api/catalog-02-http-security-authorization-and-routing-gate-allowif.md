---
id: catalog-02-http-security-authorization-and-routing-gate-allowif
title: Gate::allowIf()
summary: "Tra cứu Gate::allowIf(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, gate-allowif]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# Gate::allowIf()

## Bản chất

`Gate::allowIf()` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Bảng tổng quan API / Gate và Policy**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Gate::allowIf(fn (User $user): bool => $user->is_admin);
// Output: closure đúng thì tiếp tục; closure sai thì ném AuthorizationException.
```

**Bản chất.** `Gate::allowIf()` đánh giá closure inline và ném khi false; không phải policy method tái sử dụng.

**Khi dùng.** Dùng cho precondition đơn giản, local và không cần message/domain policy. Nếu điều kiện có tenant, ownership hoặc được dùng ở nhiều endpoint, chuyển thành Policy để tránh drift giữa các closure.

> [!NOTE]
> Closure inline khó được discover và dễ thiếu test context. Kiểm tra actor hiện tại, guard và side effect trước khi gọi; không nhét query hoặc mutation vào closure authorization.

## Khi dùng

Dùng cho precondition đơn giản, local và không cần message/domain policy. Nếu điều kiện có tenant, ownership hoặc được dùng ở nhiều endpoint, chuyển thành Policy để tránh drift giữa các closure.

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
