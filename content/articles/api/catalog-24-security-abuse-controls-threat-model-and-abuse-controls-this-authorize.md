---
id: catalog-24-security-abuse-controls-threat-model-and-abuse-controls-this-authorize
title: $this->authorize()
summary: "Tra cứu $this->authorize(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Security & Abuse Controls
language: PHP
source: Laravel Framework 13.x / api-catalog/24-security-abuse-controls/threat-model-and-abuse-controls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, security-abuse-controls, this-authorize]
related: [catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-validate, catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-body-file-caps, catalog-24-security-abuse-controls-threat-model-and-abuse-controls-url-temporarysignedroute]
updated: 2026-12-02
---
# $this->authorize()

## Bản chất

`$this->authorize()` là API được tách riêng từ bài **Threat model và abuse controls**. Context nguồn: **Cách đọc threat model / Identity và resource boundary**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function download(Request $request, Report $report): BinaryFileResponse
{
    $this->authorize('view', $report);

    abort_unless($report->tenant_id === $request->user()->tenant_id, 404);

    return response()->download($report->path);
}
// Output: actor và tenant được kiểm tra trước khi resolve file; signed URL/rate limit không thay Policy.
```

**Bản chất.** `authorize()` gọi Policy/Gate cho một action/resource và ném authorization exception khi bị từ chối. Đây là decision về quyền nghiệp vụ, không phải authentication hay abuse budget.

**Khi dùng.** Gọi sau khi route/model binding đã resolve đúng tenant boundary hoặc dùng scoped binding. Kiểm tra ownership/state ngay trước side effect; không dựa vào ID client, hidden field hoặc capability URL như bằng chứng quyền.

> [!WARNING]
> Khi kiểm tra, authenticated user đổi resource ID sang tenant khác phải nhận 403/404 theo contract và không tạo file access/audit side effect; signed URL hợp lệ không được bypass Policy.

## Khi dùng

Gọi sau khi route/model binding đã resolve đúng tenant boundary hoặc dùng scoped binding. Kiểm tra ownership/state ngay trước side effect; không dựa vào ID client, hidden field hoặc capability URL như bằng chứng quyền.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [$request->validate()](./catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-validate)
- [Request/body/file caps](./catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-body-file-caps)
- [URL::temporarySignedRoute()](./catalog-24-security-abuse-controls-threat-model-and-abuse-controls-url-temporarysignedroute)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/24-security-abuse-controls/threat-model-and-abuse-controls.md`.
- Bài nguồn: **Threat model và abuse controls**; context: **Cách đọc threat model / Identity và resource boundary**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
