---
id: catalog-02-http-security-authorization-and-routing-gate-foruser-user
title: Gate::forUser($user)
summary: "Tra cứu Gate::forUser($user): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, gate-foruser-user]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# Gate::forUser($user)

## Bản chất

`Gate::forUser($user)` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Bảng tổng quan API / Gate và Policy**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$adminGate = Gate::forUser($admin);
$adminGate->authorize('view-admin-report', [$report]);
// Output: ability được đánh giá với $admin, không phải user hiện tại.
```

**Bản chất.** `Gate::forUser($user)` bind gate vào actor chỉ định; resource và tenant scope vẫn phải truyền riêng.

**Khi dùng.** Dùng trong job/CLI/admin tool khi actor cần được truyền tường minh thay vì lấy user hiện tại. Actor phải được resolve từ command authorization hoặc service identity, không nhận raw user ID từ payload rồi tin ngay.


> [!NOTE]
> `forUser()` chỉ đổi principal của Gate instance. Vẫn truyền đúng tenant/resource, và test tránh dùng `forUser()` để bỏ qua guard/policy của request hiện tại.

| API | Kết quả | Khi nào dùng |
| --- | --- | --- |
| `Gate::allows($ability, $arguments)` | Boolean | Hiển thị/ẩn UI hoặc nhánh không ném exception |
| `Gate::denies(...)` | Boolean ngược | Nhánh từ chối tường minh |
| `Gate::authorize(...)` | Tiếp tục hoặc ném `AuthorizationException` → HTTP 403 | Boundary phải chặn thao tác |
| `Gate::inspect(...)` | `Illuminate\Auth\Access\Response` | Cần message/status chi tiết từ policy/gate |
| `Gate::any([...], $arguments)` | True nếu một ability được phép | Quyền tổng hợp; cân nhắc không làm rule khó hiểu |
| `Gate::allowIf()` / `denyIf()` | Inline check, ném khi thất bại | Check cục bộ đơn giản; không chạy `before`/`after` hooks |
| `Gate::forUser($user)` | Gate gắn với principal cụ thể | CLI/job/admin tool cần authorize actor tường minh |
| `$user->can(...)` / `cannot(...)` | Boolean | Dùng trong app/presentation; vẫn cần chặn server-side |
| `Response::denyAsNotFound()` | Deny với status 404 | Che sự tồn tại của resource khi chính sách yêu cầu |
| `Response::denyWithStatus($status)` | Deny với status tùy chỉnh | Dùng có chủ đích; status không nên thay semantics chuẩn tùy tiện |

Policy gom quyền theo model/resource; Gate phù hợp ability không gắn một model. `Gate::allows()` chỉ trả boolean; muốn message/status hoặc exception dùng `inspect()`/`authorize()`. Policy `before()` có thể mở quyền rộng và không phải lúc nào cũng chạy nếu method ability không tồn tại.

## Khi dùng

Dùng trong job/CLI/admin tool khi actor cần được truyền tường minh thay vì lấy user hiện tại. Actor phải được resolve từ command authorization hoặc service identity, không nhận raw user ID từ payload rồi tin ngay.

## Khi không dùng

Vẫn truyền đúng tenant/resource, và test tránh dùng `forUser()` để bỏ qua guard/policy của request hiện tại. | API | Kết quả | Khi nào dùng | | --- | --- | --- | | `Gate::allows($ability, $arguments)` | Boolean | Hiển thị/ẩn UI hoặc nhánh không ném exception | | `Gate::denies(...)` | Boolean ngược | Nhánh từ chối tường minh | | `Gate::authorize(...)` | Tiếp tục hoặc ném `AuthorizationException` → HTTP 403 | Boundary phải chặn thao tác | | `Gate::inspect(...)` | `Illuminate\Auth\Access\Response` | Cần message/status chi tiết từ policy/gate | | `Gate::any([...], $arguments)` | True nếu một ability được phép | Quyền tổng hợp; cân nhắc không làm rule khó hiểu | | `Gate::allowIf()` / `denyIf()` | Inline check, ném khi thất bại | Check cục bộ đơn giản; không chạy `before`/`after` hooks | | `Gate::forUser($user)` | Gate gắn với principal cụ thể | CLI/job/admin tool cần authorize actor tường minh | | `$user->can(...)` / `cannot(...)` | Boolean | Dùng trong app/presentation; vẫn cần chặn server-side | | `Response::denyAsNotFound()` | Deny với status 404 | Che sự tồn tại của resource khi chính sách yêu cầu | | `Response::denyWithStatus($status)` | Deny với status tùy chỉnh | Dùng có chủ đích; status không nên thay semantics chuẩn tùy tiện | Policy gom quyền theo model/resource; Gate phù hợp ability không gắn một model.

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
