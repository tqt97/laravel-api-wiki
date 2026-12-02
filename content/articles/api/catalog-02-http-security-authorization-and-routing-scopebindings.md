---
id: catalog-02-http-security-authorization-and-routing-scopebindings
title: scopeBindings()
summary: "Tra cứu scopeBindings(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, scopebindings]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# scopeBindings()

## Bản chất

`scopeBindings()` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Rate limiter HTTP / Route binding, scope và 404/403**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Route::get('/accounts/{account}/invoices/{invoice}', [InvoiceController::class, 'show'])
    ->scopeBindings()
    ->middleware(['auth', 'can:view,invoice']);
// Output: invoice chỉ được resolve qua quan hệ của account; mismatch trở thành binding failure trước controller.
```

**Bản chất.** `scopeBindings()` khiến implicit child binding tìm qua quan hệ của parent thay vì query child toàn cục; relation/key convention sai có thể biến request hợp lệ thành 404.


**Khi dùng.** Dùng cho nested resource có ownership parent-child rõ. Đảm bảo relation dùng đúng tenant scope, test custom key/soft delete và vẫn chạy Policy cho actor/action.

> [!NOTE]
> Scoped binding giảm IDOR ở parent-child lookup nhưng không thay authorization. Test child thuộc parent khác, parent khác tenant, custom key và route cache.

- Implicit binding giải route parameter thành model; missing thường là 404 trước controller.
- Scoped nested binding giới hạn child resource theo parent; vẫn kiểm tra tenant/authorization policy.
- Soft-deleted models và custom route key làm lookup khác mặc định.
- `denyAsNotFound()` có thể che existence, nhưng log/audit nội bộ vẫn cần lý do denial mà không lộ cho caller.
- `Route::whereNumber()`/`whereUuid()` giới hạn syntax, không phải quyền.

Implicit binding mặc định bỏ qua soft-deleted model. Với chức năng khôi phục, bật `withTrashed()` trên đúng route và vẫn authorize ability `restore`:

```php
Route::patch('/posts/{post}/restore', [PostController::class, 'restore'])
    ->withTrashed()
    ->middleware(['auth', 'can:restore,post']);
// Output: soft-deleted post được bind; user thiếu quyền bị chặn trước controller.
```

Tránh bật `withTrashed()` trên cả resource registration nếu chỉ action restore cần truy cập row đã xóa; binding thành công chỉ chứng minh row được tìm thấy, không cấp quyền xem/khôi phục.

## Khi dùng

Dùng cho nested resource có ownership parent-child rõ. Đảm bảo relation dùng đúng tenant scope, test custom key/soft delete và vẫn chạy Policy cho actor/action.

## Khi không dùng

``` Tránh bật `withTrashed()` trên cả resource registration nếu chỉ action restore cần truy cập row đã xóa; binding thành công chỉ chứng minh row được tìm thấy, không cấp quyền xem/khôi phục.

## API liên quan

- [Gate::allows($ability, $arguments)](./catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments)
- [Gate::denies(...)](./catalog-02-http-security-authorization-and-routing-gate-denies)
- [Gate::authorize(...)](./catalog-02-http-security-authorization-and-routing-gate-authorize)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/authorization-and-routing.md`.
- Bài nguồn: **Authorization, route middleware và request limits**; context: **Rate limiter HTTP / Route binding, scope và 404/403**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
