---
id: catalog-02-http-security-authorization-and-routing-denyasnotfound
title: denyAsNotFound()
summary: "Tra cứu denyAsNotFound(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, denyasnotfound]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# denyAsNotFound()

## Bản chất

`denyAsNotFound()` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Rate limiter HTTP / Route binding, scope và 404/403**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Illuminate\Auth\Access\Response;

$decision = $invoice->account_id === $account->getKey()
    ? Response::allow()
    : Response::denyAsNotFound('Invoice is not visible.');
// Output: invoice không thuộc account được biểu diễn thành 404 thay vì 403.
```

**Bản chất.** `denyAsNotFound()` tạo authorization denial có status 404, giúp policy che sự tồn tại resource. Nó không biến record missing thành policy decision và không thay audit nội bộ.


**Khi dùng.** Dùng cho resource mà 403 sẽ tiết lộ ownership/existence, như invoice riêng tư. Giữ semantics nhất quán ở show/update/delete và xác định log nội bộ tương ứng.

> [!NOTE]
> 404 masking giảm enumeration nhưng có thể che bug policy nếu lạm dụng. Test missing record, wrong tenant, authenticated deny và audit event để phân biệt nội bộ.

## Khi dùng

Dùng cho resource mà 403 sẽ tiết lộ ownership/existence, như invoice riêng tư. Giữ semantics nhất quán ở show/update/delete và xác định log nội bộ tương ứng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
