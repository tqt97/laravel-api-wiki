---
id: catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-withcookie
title: withCookie()
summary: "Tra cứu withCookie(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP State
language: PHP
source: Laravel Framework 13.x / api-catalog/11-http-state-and-responses/sessions-cookies-redirects-urls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-state-and-responses, withcookie]
related: [catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-session-get, catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-put, catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-flash]
updated: 2026-12-02
---
# withCookie()

## Bản chất

`withCookie()` là API được tách riêng từ bài **Sessions, cookies, redirects và URLs**. Context nguồn: **Session lifecycle / Cookie contract**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = response()->json(['ok' => true])
    ->withCookie(cookie(
        'flow', 'started', 10,
        path: '/', secure: true, httpOnly: true, raw: false, sameSite: 'lax',
    ));
// Output: response có Set-Cookie với Max-Age/lifetime và security flags đã khai báo.
```

**Bản chất.** `cookie()` tạo cookie object; `withCookie()` gắn nó vào response `Set-Cookie`. Cookie state nằm ở browser/client, chịu domain/path/Secure/HttpOnly/SameSite và CORS credential policy.

**Khi dùng.** Dùng cookie cho state nhỏ phù hợp client-side/session identifier; đặt flags theo threat model và deployment HTTPS.

> [!WARNING]
> `HttpOnly` không chống CSRF; `SameSite` không giải quyết mọi cross-site flow. Test browser thật sau reverse proxy TLS, domain/path, expiry và CORS credentials; không đưa secret tùy ý vào cookie không mã hóa phù hợp.

## Khi dùng

Dùng cookie cho state nhỏ phù hợp client-side/session identifier; đặt flags theo threat model và deployment HTTPS.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [session()->get()](./catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-session-get)
- [put()](./catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-put)
- [flash()](./catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-flash)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/11-http-state-and-responses/sessions-cookies-redirects-urls.md`.
- Bài nguồn: **Sessions, cookies, redirects và URLs**; context: **Session lifecycle / Cookie contract**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
