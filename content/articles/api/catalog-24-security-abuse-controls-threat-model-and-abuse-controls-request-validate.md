---
id: catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-validate
title: $request->validate()
summary: "Tra cứu $request->validate(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Security & Abuse Controls
language: PHP
source: Laravel Framework 13.x / api-catalog/24-security-abuse-controls/threat-model-and-abuse-controls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, security-abuse-controls, request-validate]
related: [catalog-24-security-abuse-controls-threat-model-and-abuse-controls-this-authorize, catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-body-file-caps, catalog-24-security-abuse-controls-threat-model-and-abuse-controls-url-temporarysignedroute]
updated: 2026-12-02
---
# $request->validate()

## Bản chất

`$request->validate()` là API được tách riêng từ bài **Threat model và abuse controls**. Context nguồn: **Cách đọc threat model / Identity và resource boundary**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$data = $request->validate([
    'file' => ['required', 'file', 'max:10240'],
    'title' => ['required', 'string', 'max:120'],
]);

// Output: input sai bị từ chối trước business action; size limit cần đi cùng web-server/body limit.
```

**Bản chất.** Validation kiểm tra shape, type, format và một số rule input. Nó không tự enforce authorization, uniqueness race, quota toàn account hoặc database invariant.

**Khi dùng.** Đặt max length, max file/page, enum allowlist, URL scheme và array cardinality. Rule phải tương ứng với resource budget; validation 10MB không có nghĩa Nginx/PHP/queue cũng chịu được payload đó.

> [!IMPORTANT]
> Khi kiểm tra, input vượt từng lớp body/web-server/PHP/framework phải fail trước khi tốn DB/queue; validation pass không có nghĩa quota hoặc business invariant đã đạt.

## Khi dùng

Đặt max length, max file/page, enum allowlist, URL scheme và array cardinality. Rule phải tương ứng với resource budget; validation 10MB không có nghĩa Nginx/PHP/queue cũng chịu được payload đó.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [$this->authorize()](./catalog-24-security-abuse-controls-threat-model-and-abuse-controls-this-authorize)
- [Request/body/file caps](./catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-body-file-caps)
- [URL::temporarySignedRoute()](./catalog-24-security-abuse-controls-threat-model-and-abuse-controls-url-temporarysignedroute)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/24-security-abuse-controls/threat-model-and-abuse-controls.md`.
- Bài nguồn: **Threat model và abuse controls**; context: **Cách đọc threat model / Identity và resource boundary**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
