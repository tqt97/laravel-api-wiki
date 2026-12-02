---
id: catalog-24-security-abuse-controls-threat-model-and-abuse-controls-http-preventstrayrequests
title: Http::preventStrayRequests()
summary: "Tra cứu Http::preventStrayRequests(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Security & Abuse Controls
language: PHP
source: Laravel Framework 13.x / api-catalog/24-security-abuse-controls/threat-model-and-abuse-controls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, security-abuse-controls, http-preventstrayrequests]
related: [catalog-24-security-abuse-controls-threat-model-and-abuse-controls-this-authorize, catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-validate, catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-body-file-caps]
updated: 2026-12-02
---
# Http::preventStrayRequests()

## Bản chất

`Http::preventStrayRequests()` là API được tách riêng từ bài **Threat model và abuse controls**. Context nguồn: **Capability URL và replay / Abuse budget và input boundary**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Http::preventStrayRequests();

Http::fake([
    'https://api.example.test/*' => Http::response(['ok' => true]),
]);

// Output: test fail nếu code gọi outbound URL chưa được fake/allowlist.
```

**Bản chất.** API bảo vệ test suite khỏi network call ngoài dự kiến. Nó không phải production SSRF firewall; production vẫn cần egress network policy và URL validation.

**Khi dùng.** Bật trong test bootstrap, khai báo fake theo host/path và assert request method/body/header. Test redirect, private IP và malformed URL ở application validator riêng.

> [!IMPORTANT]
> Khi kiểm tra, test phải fail khi URL ngoài allowlist hoặc HTTP method/header bất ngờ; pass của API này không phải bằng chứng production egress đã an toàn.

## Khi dùng

Bật trong test bootstrap, khai báo fake theo host/path và assert request method/body/header. Test redirect, private IP và malformed URL ở application validator riêng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
