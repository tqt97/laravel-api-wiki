---
id: catalog-02-http-security-authorization-and-routing-user-can
title: $user->can()
summary: "Tra cứu $user->can(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, user-can]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# $user->can()

## Bản chất

`$user->can()` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Bảng tổng quan API / Gate và Policy**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$canUpdate = $user->can('update', [$post, $tenant]);
$cannotDelete = $user->cannot('delete', [$post, $tenant]);
// Output: boolean theo actor được gọi; không tự tạo HTTP response hoặc scope collection query.
```

**Bản chất.** `$user->can()`/`cannot()` là proxy tới Gate cho actor cụ thể, tiện trong service/view nhưng vẫn là boolean decision. Nó không tự throw, không đổi query và không đảm bảo caller đang dùng đúng tenant/resource instance.

**Khi dùng.** Dùng để branch trong application/presentation khi đã có model và actor server-trusted. Ở mutation boundary cần fail-fast có thể dùng `authorize()`; với collection phải scope query trước rồi mới dùng policy cho action phù hợp.

> [!NOTE]
> Test `can`/`cannot` với actor khác tenant, model missing và policy `before()`. Không dùng boolean này để quyết định quyền duy nhất ở client-side hoặc để thay middleware trên endpoint.

Gate/policy vẫn cần giữ ở server boundary. Trong policy, kiểm tra owner/tenant, trạng thái hiện tại và hành động cụ thể. Scope truy vấn theo tenant cũng cần thiết để list/show không rò resource; authorization ở một nút không bảo vệ endpoint khác tự động.

Trong policy, kiểm tra owner/tenant, trạng thái hiện tại và hành động cụ thể. Scope truy vấn theo tenant cũng cần thiết để list/show không rò resource; authorization ở một nút không bảo vệ endpoint khác tự động.

## Khi dùng

Dùng để branch trong application/presentation khi đã có model và actor server-trusted. Ở mutation boundary cần fail-fast có thể dùng `authorize()`; với collection phải scope query trước rồi mới dùng policy cho action phù hợp.

## Khi không dùng

Không dùng boolean này để quyết định quyền duy nhất ở client-side hoặc để thay middleware trên endpoint.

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
