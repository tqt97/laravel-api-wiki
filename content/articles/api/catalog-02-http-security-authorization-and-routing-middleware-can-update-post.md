---
id: catalog-02-http-security-authorization-and-routing-middleware-can-update-post
title: ->middleware('can:update,post')
summary: "Tra cứu ->middleware('can:update,post'): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, middleware-can-update-post]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# ->middleware('can:update,post')

## Bản chất

`->middleware('can:update,post')` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Gate và Policy / Route middleware và Laravel 13 attributes**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Route::put('/posts/{post}', [PostController::class, 'update'])
    ->middleware(['auth', 'can:update,post']);
// Output: route binding post xong mới authorize update; deny dừng trước controller.
```

**Bản chất.** `can:update,post` lấy parameter `post` từ route sau binding rồi gọi policy/ability trước controller. Nếu binding không resolve đúng class hoặc tên parameter lệch, authorization có thể fail sai hoặc đánh giá nhầm object.


**Khi dùng.** Dùng cho mutation/resource action có một model route rõ ràng. Với collection, batch hoặc tenant query, vẫn authorize từng operation ở service/policy và không coi middleware này là query scope.

> [!NOTE]
> Test parameter name, custom key, missing model và cross-tenant model. `can` đúng vẫn không ngăn controller tự query thêm record ngoài scope.

## Khi dùng

Dùng cho mutation/resource action có một model route rõ ràng. Với collection, batch hoặc tenant query, vẫn authorize từng operation ở service/policy và không coi middleware này là query scope.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Gate::allows($ability, $arguments)](./catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments)
- [Gate::denies(...)](./catalog-02-http-security-authorization-and-routing-gate-denies)
- [Gate::authorize(...)](./catalog-02-http-security-authorization-and-routing-gate-authorize)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/authorization-and-routing.md`.
- Bài nguồn: **Authorization, route middleware và request limits**; context: **Gate và Policy / Route middleware và Laravel 13 attributes**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
