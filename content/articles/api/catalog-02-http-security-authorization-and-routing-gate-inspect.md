---
id: catalog-02-http-security-authorization-and-routing-gate-inspect
title: Gate::inspect(...)
summary: "Tra cứu Gate::inspect(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, gate-inspect]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# Gate::inspect(...)

## Bản chất

`Gate::inspect(...)` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Bảng tổng quan API / Gate và Policy**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$decision = Gate::inspect('update', [$post, $tenant]);
$message = $decision->message();
// Output: Response chứa allowed/message/code để caller quyết định cách render.
```

**Bản chất.** `Gate::inspect()` trả `Illuminate\Auth\Access\Response`, giữ allowed/message/code từ policy mà không ném exception. Caller có thể dùng cùng decision cho UI, audit hoặc HTTP mapping.

**Khi dùng.** Chọn API này khi response cần phân biệt `denyAsNotFound()`, status custom hoặc reason có thể hiển thị; message từ policy vẫn phải được xem là public-safe trước khi trả ra ngoài.

> [!NOTE]
> Test cả `allowed()`, `message()` và `status()`/code nếu policy dùng chúng. Đừng mặc định message nội bộ an toàn để đưa vào production response.

## Khi dùng

Chọn API này khi response cần phân biệt `denyAsNotFound()`, status custom hoặc reason có thể hiển thị; message từ policy vẫn phải được xem là public-safe trước khi trả ra ngoài.

## Khi không dùng

Đừng mặc định message nội bộ an toàn để đưa vào production response.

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
