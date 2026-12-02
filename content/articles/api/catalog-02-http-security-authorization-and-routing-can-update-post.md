---
id: catalog-02-http-security-authorization-and-routing-can-update-post
title: ->can('update', 'post')
summary: "Tra cứu ->can('update', 'post'): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, can-update-post]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# ->can('update', 'post')

## Bản chất

`->can('update', 'post')` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Gate và Policy / Route middleware và Laravel 13 attributes**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Route::put('/posts/{post}', [PostController::class, 'update'])
    ->can('update', 'post');
// Output: route metadata gọi ability update với route parameter post.
```

**Bản chất.** `Route::can()` khai báo authorization middleware/metadata cạnh route declaration; nó vẫn cần route binding và policy resolution, không tự thêm `where tenant_id` vào query collection.


**Khi dùng.** Dùng khi action có contract quyền ổn định và muốn route tự mô tả ability. Dùng middleware class/Policy trực tiếp khi cần điều kiện động, nhiều resource hoặc error mapping đặc thù.

> [!NOTE]
> `can()` không nhìn vào toàn bộ collection. Test cả route model và danh sách nhiều tenant; authorization của endpoint không tự bảo vệ các query phát sinh bên trong controller.

## Khi dùng

Dùng khi action có contract quyền ổn định và muốn route tự mô tả ability. Dùng middleware class/Policy trực tiếp khi cần điều kiện động, nhiều resource hoặc error mapping đặc thù.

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
