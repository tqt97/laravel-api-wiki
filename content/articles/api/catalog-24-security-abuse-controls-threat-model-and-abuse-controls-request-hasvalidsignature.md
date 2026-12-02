---
id: catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-hasvalidsignature
title: $request->hasValidSignature()
summary: "Tra cứu $request->hasValidSignature(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Security & Abuse Controls
language: PHP
source: Laravel Framework 13.x / api-catalog/24-security-abuse-controls/threat-model-and-abuse-controls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, security-abuse-controls, request-hasvalidsignature]
related: [catalog-24-security-abuse-controls-threat-model-and-abuse-controls-this-authorize, catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-validate, catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-body-file-caps]
updated: 2026-12-02
---
# $request->hasValidSignature()

## Bản chất

`$request->hasValidSignature()` là API được tách riêng từ bài **Threat model và abuse controls**. Context nguồn: **Identity và resource boundary / Capability URL và replay**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
abort_unless($request->hasValidSignature(), 403);

$export = Export::query()->findOrFail($request->integer('export'));
$this->authorize('download', $export);

// Output: signature/expiry hợp lệ trước, sau đó resource policy vẫn được thực thi.
```

**Bản chất.** Method xác minh signature và expiration của request URL. Nó không biết URL đã bị dùng chưa, actor hiện tại là ai hoặc resource có bị revoke/đổi tenant không.

**Khi dùng.** Dùng cùng authorization và trạng thái resource. Nếu cần one-time link, lưu nonce/consumed-at hoặc token record có unique constraint; không cố giải quyết replay chỉ bằng cách giảm TTL.

> [!IMPORTANT]
> Signed URL là integrity/capability control, không phải authentication và không phải authorization đầy đủ.

> [!NOTE]
> Sửa path/query được ký phải fail; cùng URL hợp lệ vẫn có thể replay trong expiry window nếu không có nonce/consumed state.

## Khi dùng

Dùng cùng authorization và trạng thái resource. Nếu cần one-time link, lưu nonce/consumed-at hoặc token record có unique constraint; không cố giải quyết replay chỉ bằng cách giảm TTL.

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
