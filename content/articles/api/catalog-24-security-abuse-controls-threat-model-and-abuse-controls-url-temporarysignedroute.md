---
id: catalog-24-security-abuse-controls-threat-model-and-abuse-controls-url-temporarysignedroute
title: URL::temporarySignedRoute()
summary: "Tra cứu URL::temporarySignedRoute(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Security & Abuse Controls
language: PHP
source: Laravel Framework 13.x / api-catalog/24-security-abuse-controls/threat-model-and-abuse-controls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, security-abuse-controls, url-temporarysignedroute]
related: [catalog-24-security-abuse-controls-threat-model-and-abuse-controls-this-authorize, catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-validate, catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-body-file-caps]
updated: 2026-12-02
---
# URL::temporarySignedRoute()

## Bản chất

`URL::temporarySignedRoute()` là API được tách riêng từ bài **Threat model và abuse controls**. Context nguồn: **Identity và resource boundary / Capability URL và replay**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$url = URL::temporarySignedRoute(
    'exports.download',
    now()->addMinutes(10),
    ['export' => $export->getKey()],
);

// Output: URL có signature và expires query; URL không tự trở thành one-time hoặc ownership grant.
```

**Bản chất.** Temporary signed route bảo vệ integrity của URL parameters và thời hạn. Người có URL trong thời gian hợp lệ vẫn có thể replay/share nó nếu không có thêm nonce/consumption policy.

**Khi dùng.** Dùng cho capability download/action giới hạn thời gian, nhưng vẫn authorize resource/tenant tại endpoint. Không đưa secret/PII vào query string nếu URL có thể xuất hiện trong history, referrer hoặc log.

> [!WARNING]
> Khi kiểm tra, sửa path/query được ký phải fail; cùng URL hợp lệ vẫn có thể replay trong expiry window nếu không có nonce/consumed state.

## Khi dùng

Dùng cho capability download/action giới hạn thời gian, nhưng vẫn authorize resource/tenant tại endpoint. Không đưa secret/PII vào query string nếu URL có thể xuất hiện trong history, referrer hoặc log.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [$this->authorize()](./catalog-24-security-abuse-controls-threat-model-and-abuse-controls-this-authorize)
- [$request->validate()](./catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-validate)
- [Request/body/file caps](./catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-body-file-caps)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/24-security-abuse-controls/threat-model-and-abuse-controls.md`.
- Bài nguồn: **Threat model và abuse controls**; context: **Identity và resource boundary / Capability URL và replay**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
