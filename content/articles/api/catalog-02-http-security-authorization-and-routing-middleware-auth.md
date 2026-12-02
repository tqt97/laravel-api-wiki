---
id: catalog-02-http-security-authorization-and-routing-middleware-auth
title: ->middleware('auth')
summary: "Tra cứu ->middleware('auth'): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, middleware-auth]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# ->middleware('auth')

## Bản chất

`->middleware('auth')` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Gate và Policy / Route middleware và Laravel 13 attributes**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Route::get('/dashboard', DashboardController::class)
    ->middleware('auth');
// Output: guest bị challenge/redirect; authenticated request đi tiếp.
```

**Bản chất.** `auth` gọi guard đã cấu hình để resolve principal và dừng guest request; nó không kiểm tra ability, ownership, tenant hay trạng thái resource. Guard sai có thể làm route “đã có auth” nhưng xác thực bằng trust model khác dự kiến.


**Khi dùng.** Dùng làm lớp đầu tiên cho route cần đăng nhập. Chọn guard tường minh khi app có nhiều auth mode, rồi thêm `can`/Policy và query scope cho resource; test guest, wrong guard và authenticated-but-forbidden.

> [!NOTE]
> `auth` chỉ tạo authenticated boundary. Test tiếp resource không tồn tại, khác tenant và user hợp lệ nhưng bị cấm; nếu chỉ test guest, IDOR vẫn có thể lọt qua.

## Khi dùng

Dùng làm lớp đầu tiên cho route cần đăng nhập. Chọn guard tường minh khi app có nhiều auth mode, rồi thêm `can`/Policy và query scope cho resource; test guest, wrong guard và authenticated-but-forbidden.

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
