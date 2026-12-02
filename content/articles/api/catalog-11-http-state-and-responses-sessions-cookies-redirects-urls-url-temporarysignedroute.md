---
id: catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-url-temporarysignedroute
title: URL::temporarySignedRoute()
summary: "Tra cứu URL::temporarySignedRoute(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP State
language: PHP
source: Laravel Framework 13.x / api-catalog/11-http-state-and-responses/sessions-cookies-redirects-urls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-state-and-responses, url-temporarysignedroute]
related: [catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-session-get, catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-put, catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-flash]
updated: 2026-12-02
---
# URL::temporarySignedRoute()

## Bản chất

`URL::temporarySignedRoute()` là API được tách riêng từ bài **Sessions, cookies, redirects và URLs**. Context nguồn: **Redirect và URL generation / Signed URL**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$url = URL::temporarySignedRoute(
    'unsubscribe',
    now()->addMinutes(30),
    ['user' => $user->id],
);
// Output: URL có signature và expires; middleware signed có thể reject URL bị sửa/hết hạn.
```

**Bản chất.** Signed route bảo vệ integrity của URL parameters bằng app key; temporary variant thêm expiry. Middleware `signed` không tự authorize resource hoặc ngăn replay trước expiry.

**Khi dùng.** Dùng cho unsubscribe/download/action link không cần session khi capability tạm thời phù hợp.

> [!IMPORTANT]
> Signature không làm URL bí mật; URL có thể xuất hiện trong log/referrer. Handler vẫn kiểm tra user/resource scope, trạng thái và replay policy; revoke tức thời cần cơ chế riêng.

## Khi dùng

Dùng cho unsubscribe/download/action link không cần session khi capability tạm thời phù hợp.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [session()->get()](./catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-session-get)
- [put()](./catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-put)
- [flash()](./catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-flash)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/11-http-state-and-responses/sessions-cookies-redirects-urls.md`.
- Bài nguồn: **Sessions, cookies, redirects và URLs**; context: **Redirect và URL generation / Signed URL**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
