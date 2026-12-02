---
id: catalog-24-security-abuse-controls-threat-model-and-abuse-controls-ratelimiter-for
title: RateLimiter::for()
summary: "Tra cứu RateLimiter::for(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Security & Abuse Controls
language: PHP
source: Laravel Framework 13.x / api-catalog/24-security-abuse-controls/threat-model-and-abuse-controls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, security-abuse-controls, ratelimiter-for]
related: [catalog-24-security-abuse-controls-threat-model-and-abuse-controls-this-authorize, catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-validate, catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-body-file-caps]
updated: 2026-12-02
---
# RateLimiter::for()

## Bản chất

`RateLimiter::for()` là API được tách riêng từ bài **Threat model và abuse controls**. Context nguồn: **Capability URL và replay / Abuse budget và input boundary**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
RateLimiter::for('exports', function (Request $request): Limit {
    $actor = $request->user()?->getAuthIdentifier() ?? 'guest';
    $tenant = $request->user()?->tenant_id ?? 'public';

    return Limit::perMinute(10)->by($tenant.'|'.$actor.'|exports');
});

// Output: policy quota gắn theo tenant + actor + operation, không dùng một global key gây noisy-neighbor.
```

**Bản chất.** `RateLimiter::for()` đăng ký named limiter, tách policy khỏi route/controller. Key dimension quyết định fairness, bypass risk và blast radius.

**Khi dùng.** Chọn key theo threat model: user, tenant, IP, device hoặc resource; có thể kết hợp nhiều Limit cho actor và global cap. Anonymous fallback phải có policy riêng để tránh account enumeration và shared-IP false positive.

> [!WARNING]
> Khi kiểm tra, một actor không được chiếm hết quota tenant nếu fairness yêu cầu; đổi IP/user-agent không được bypass bucket khi identity đã biết.

## Khi dùng

Chọn key theo threat model: user, tenant, IP, device hoặc resource; có thể kết hợp nhiều Limit cho actor và global cap. Anonymous fallback phải có policy riêng để tránh account enumeration và shared-IP false positive.

## Khi không dùng

'public';     return Limit::perMinute(10)->by($tenant.'|'.$actor.'|exports'); }); // Output: policy quota gắn theo tenant + actor + operation, không dùng một global key gây noisy-neighbor.

## API liên quan

- [$this->authorize()](./catalog-24-security-abuse-controls-threat-model-and-abuse-controls-this-authorize)
- [$request->validate()](./catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-validate)
- [Request/body/file caps](./catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-body-file-caps)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/24-security-abuse-controls/threat-model-and-abuse-controls.md`.
- Bài nguồn: **Threat model và abuse controls**; context: **Capability URL và replay / Abuse budget và input boundary**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
