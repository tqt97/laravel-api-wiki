---
id: catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-redirect-route
title: redirect()->route()
summary: "Tra cứu redirect()->route(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP State
language: PHP
source: Laravel Framework 13.x / api-catalog/11-http-state-and-responses/sessions-cookies-redirects-urls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-state-and-responses, redirect-route]
related: [catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-session-get, catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-put, catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-flash]
updated: 2026-12-02
---
# redirect()->route()

## Bản chất

`redirect()->route()` là API được tách riêng từ bài **Sessions, cookies, redirects và URLs**. Context nguồn: **Cookie contract / Redirect và URL generation**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return redirect()->route('checkout.show', ['checkout' => $checkout])
    ->with('status', 'Đã cập nhật');
// Output: redirect response, thường 302, có Location tới named route và flash status cho request sau.
```

**Bản chất.** API tạo HTTP redirect từ route name/parameters; `Location` là contract chính và browser/client quyết định follow.

**Khi dùng.** Dùng cho browser PRG flow hoặc canonical navigation. API client nên nhận JSON contract rõ thay vì phụ thuộc redirect.

> [!NOTE]
> Test status, Location, flash state và behavior khi client không follow redirect. `back()` phụ thuộc Referer; `away()` cần host allowlist.

## Khi dùng

Dùng cho browser PRG flow hoặc canonical navigation. API client nên nhận JSON contract rõ thay vì phụ thuộc redirect.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [session()->get()](./catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-session-get)
- [put()](./catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-put)
- [flash()](./catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-flash)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/11-http-state-and-responses/sessions-cookies-redirects-urls.md`.
- Bài nguồn: **Sessions, cookies, redirects và URLs**; context: **Cookie contract / Redirect và URL generation**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
