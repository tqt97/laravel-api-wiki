---
id: catalog-02-http-security-authorization-and-routing-denyif
title: denyIf()
summary: "Tra cứu denyIf(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, denyif]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# denyIf()

## Bản chất

`denyIf()` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Bảng tổng quan API / Gate và Policy**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Gate::denyIf(fn (User $user): bool => ! $user->is_admin);
// Output: closure đúng thì ném AuthorizationException; false thì tiếp tục.
```

**Bản chất.** `denyIf()` là fail-fast guard: closure đúng sẽ ném `AuthorizationException`; không phải API lấy reason code.

**Khi dùng.** Dùng cho invariant cấm tuyệt đối ở boundary, như actor bị khóa hoặc route không được chạy. Nếu UI cần liệt kê lý do hoặc cho phép fallback, dùng `inspect()`/Policy thay vì ném ngay.

> [!NOTE]
> Khi closure trả `true`, `denyIf()` ném exception ngay và mọi dòng sau đó không được chạy; đặt nó trước query tốn phí hoặc mutation. Assert exception/status ở HTTP layer và test closure `false` vẫn cho flow hợp lệ đi tiếp.

## Khi dùng

Dùng cho invariant cấm tuyệt đối ở boundary, như actor bị khóa hoặc route không được chạy. Nếu UI cần liệt kê lý do hoặc cho phép fallback, dùng `inspect()`/Policy thay vì ném ngay.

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
