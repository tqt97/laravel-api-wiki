---
id: catalog-24-security-abuse-controls-threat-model-and-abuse-controls-redaction-audit-evidence
title: Redaction/audit evidence
summary: "Tra cứu Redaction/audit evidence: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Security & Abuse Controls
language: PHP
source: Laravel Framework 13.x / api-catalog/24-security-abuse-controls/threat-model-and-abuse-controls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, security-abuse-controls, redaction-audit-evidence]
related: [catalog-24-security-abuse-controls-threat-model-and-abuse-controls-this-authorize, catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-validate, catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-body-file-caps]
updated: 2026-12-02
---
# Redaction/audit evidence

## Bản chất

`Redaction/audit evidence` là API được tách riêng từ bài **Threat model và abuse controls**. Context nguồn: **Capability URL và replay / Abuse budget và input boundary**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
logger()->warning('abuse_control_triggered', [
    'control' => 'exports_rate_limit',
    'actor_hash' => hash('sha256', (string) $request->user()?->getAuthIdentifier()),
    'request_id' => (string) request()->header('X-Request-Id'),
]);

// Output: audit giữ đủ correlation/control evidence nhưng không lưu token, signed URL đầy đủ hoặc payload nhạy cảm.
```

**Bản chất.** Redaction/audit evidence là observability control: ghi lại control nào kích hoạt, ai/flow nào bị ảnh hưởng và khi nào, với dữ liệu tối thiểu cần điều tra.

**Khi dùng.** Chuẩn hóa field, hash/pseudonymize actor, retention, access control và secret scanning. Tách security event khỏi raw request log; evidence phải hỗ trợ điều tra mà không tạo thêm kho PII/credential.

> [!WARNING]
> Khi kiểm tra, log snapshot phải không chứa bearer token, signed URL nguyên vẹn, password, raw file/body hoặc secret; đồng thời vẫn truy được control hit và correlation ID.

## Khi dùng

Chuẩn hóa field, hash/pseudonymize actor, retention, access control và secret scanning. Tách security event khỏi raw request log; evidence phải hỗ trợ điều tra mà không tạo thêm kho PII/credential.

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
