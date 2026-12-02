---
id: catalog-02-http-security-authorization-and-routing-authorize-update-post
title: #[Authorize('update', 'post')]
summary: "Tra cứu #[Authorize('update', 'post')]: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, authorize-update-post]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# #[Authorize('update', 'post')]

## Bản chất

`#[Authorize('update', 'post')]` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Gate và Policy / Route middleware và Laravel 13 attributes**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
#[Authorize('update', 'post')]
final class UpdatePostController
{
    public function __invoke(Post $post): Response
    {
        $post->update(['title' => 'Updated']);
        return response()->noContent();
    }
}
// Output: ability update được authorize trước khi action thực hiện.
```

**Bản chất.** `#[Authorize('update', 'post')]` mô tả ability và route parameter để framework gọi authorization; nó vẫn phụ thuộc binding `post`, policy method và actor guard. Attribute không tự thêm tenant predicate vào query.


**Khi dùng.** Dùng cho action có model parameter ổn định và muốn đặt authorization gần controller. Với nhiều model, condition động hoặc batch, dùng Policy/service explicit để dễ audit.

> [!NOTE]
> Test parameter name, custom binding, cross-tenant object và policy deny. Attribute pass chỉ chứng minh ability pass trên object đã resolve, không chứng minh collection/query an toàn.

## Khi dùng

Dùng cho action có model parameter ổn định và muốn đặt authorization gần controller. Với nhiều model, condition động hoặc batch, dùng Policy/service explicit để dễ audit.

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
