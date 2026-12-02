---
id: catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-guard
title: Auth::guard()
summary: "Tra cứu Auth::guard(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/first-party-auth-and-frontend-adapters.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, auth-guard]
related: [catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-user, catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth, catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-sanctum-spa-cookie]
updated: 2026-12-02
---
# Auth::guard()

## Bản chất

`Auth::guard()` là API được tách riêng từ bài **First-party auth và frontend adapters**. Context nguồn: **Tách authentication và authorization / Auth APIs**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$user = Auth::guard('web')->user();
$apiUser = Auth::guard('api')->user();

// Output: mỗi guard có thể resolve principal/lifecycle khác nhau; không được trộn hai identity trong một request.
```

**Bản chất.** `guard()` chọn cơ chế xác thực cụ thể: session, token hoặc custom guard. Guard quyết định credential đọc từ đâu và user provider resolve thế nào.

**Khi dùng.** Chọn guard tường minh ở boundary khi route có nhiều cơ chế auth. Nếu một endpoint chấp nhận nhiều guard, định nghĩa precedence và conflict behavior; không lấy user từ guard này rồi kiểm tra ability của guard khác.

> [!IMPORTANT]
> Test đồng thời cookie và bearer credential. Nếu hai guard resolve hai user khác nhau, endpoint phải có conflict policy rõ ràng thay vì âm thầm chọn identity đầu tiên.

## Khi dùng

Chọn guard tường minh ở boundary khi route có nhiều cơ chế auth. Nếu một endpoint chấp nhận nhiều guard, định nghĩa precedence và conflict behavior; không lấy user từ guard này rồi kiểm tra ability của guard khác.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Auth::user()](./catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-user)
- [auth](./catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth)
- [Sanctum SPA cookie](./catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-sanctum-spa-cookie)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/18-first-party-auth-frontend/first-party-auth-and-frontend-adapters.md`.
- Bài nguồn: **First-party auth và frontend adapters**; context: **Tách authentication và authorization / Auth APIs**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
