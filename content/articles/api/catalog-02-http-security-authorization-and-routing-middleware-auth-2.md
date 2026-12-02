---
id: catalog-02-http-security-authorization-and-routing-middleware-auth-2
title: #[Middleware('auth')]
summary: "Tra cứu #[Middleware('auth')]: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, middleware-auth]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# #[Middleware('auth')]

## Bản chất

`#[Middleware('auth')]` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Gate và Policy / Route middleware và Laravel 13 attributes**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
#[Middleware('auth')]
final class DashboardController
{
    public function __invoke(): Response
    {
        return response('dashboard');
    }
}
// Output: auth middleware được gắn bằng attribute lên handler.
```

**Bản chất.** `#[Middleware('auth')]` đưa alias middleware vào metadata của controller/action; route discovery phải nạp attribute và alias phải resolve đúng guard. Nó không tự thay middleware group hoặc policy của resource.


**Khi dùng.** Dùng khi auth requirement thuộc riêng handler và muốn đọc contract gần code. Test route sau discovery, guard name, group middleware và exclusion để biết thứ tự cuối cùng.

> [!NOTE]
> Attribute làm auth requirement gần handler nhưng có thể khó truy thứ tự với group middleware; kiểm tra `route:list`/HTTP test thay vì giả định annotation tự được áp.

## Khi dùng

Dùng khi auth requirement thuộc riêng handler và muốn đọc contract gần code. Test route sau discovery, guard name, group middleware và exclusion để biết thứ tự cuối cùng.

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
