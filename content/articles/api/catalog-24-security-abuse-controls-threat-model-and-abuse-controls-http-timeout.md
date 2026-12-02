---
id: catalog-24-security-abuse-controls-threat-model-and-abuse-controls-http-timeout
title: Http::timeout()
summary: "Tra cứu Http::timeout(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Security & Abuse Controls
language: PHP
source: Laravel Framework 13.x / api-catalog/24-security-abuse-controls/threat-model-and-abuse-controls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, security-abuse-controls, http-timeout]
related: [catalog-24-security-abuse-controls-threat-model-and-abuse-controls-this-authorize, catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-validate, catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-body-file-caps]
updated: 2026-12-02
---
# Http::timeout()

## Bản chất

`Http::timeout()` là API được tách riêng từ bài **Threat model và abuse controls**. Context nguồn: **Capability URL và replay / Abuse budget và input boundary**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = Http::connectTimeout(1)
    ->timeout(3)
    ->get($allowlistedUrl);

// Output: outbound request không giữ worker vô hạn; URL allowlist và egress policy vẫn là control bắt buộc.
```

**Bản chất.** Timeout giới hạn resource consumption của outbound call, nhưng không ngăn request tới private IP, redirect độc hại hoặc DNS rebinding.

**Khi dùng.** Kết hợp scheme/host/IP allowlist, redirect policy, response-size cap, DNS/egress firewall và audit URL. Không đưa URL user vào HTTP client chỉ vì đã đặt timeout.

> [!WARNING]
> Khi kiểm tra, private IP, redirect ra private IP, DNS rebinding và response quá lớn phải bị chặn bởi lớp tương ứng; timeout chỉ giới hạn thời gian giữ worker.

## Khi dùng

Kết hợp scheme/host/IP allowlist, redirect policy, response-size cap, DNS/egress firewall và audit URL. Không đưa URL user vào HTTP client chỉ vì đã đặt timeout.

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
