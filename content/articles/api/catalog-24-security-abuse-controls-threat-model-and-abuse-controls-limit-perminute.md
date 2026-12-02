---
id: catalog-24-security-abuse-controls-threat-model-and-abuse-controls-limit-perminute
title: Limit::perMinute()
summary: "Tra cứu Limit::perMinute(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Security & Abuse Controls
language: PHP
source: Laravel Framework 13.x / api-catalog/24-security-abuse-controls/threat-model-and-abuse-controls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, security-abuse-controls, limit-perminute]
related: [catalog-24-security-abuse-controls-threat-model-and-abuse-controls-this-authorize, catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-validate, catalog-24-security-abuse-controls-threat-model-and-abuse-controls-request-body-file-caps]
updated: 2026-12-02
---
# Limit::perMinute()

## Bản chất

`Limit::perMinute()` là API được tách riêng từ bài **Threat model và abuse controls**. Context nguồn: **Capability URL và replay / Abuse budget và input boundary**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$limit = Limit::perMinute(10)
    ->by($request->user()?->getAuthIdentifier() ?? $request->ip())
    ->response(function (Request $request, array $headers) {
        return response()->json([
            'code' => 'rate_limited',
            'retry_after' => $headers['Retry-After'] ?? null,
        ], 429, $headers);
    });

// Output: vượt quota trả 429 với Retry-After; response policy không cấp quyền và không làm request an toàn hơn.
```

**Bản chất.** `Limit::perMinute()` định nghĩa quota/window và `by()` định danh bucket. Fixed window có thể tạo boundary burst; backend/cache driver và atomicity ảnh hưởng semantics.

**Khi dùng.** Trả 429 nhất quán, metric theo limiter/key class và cap expensive operation trước khi queue. Với payment/export, rate limit chỉ là lớp admission; vẫn cần idempotency, authorization và concurrency limit.

> [!NOTE]
> Fixed window có thể tạo burst ở ranh giới phút. Test boundary, cache backend failure và concurrent requests; `Retry-After` phải khớp policy client có thể thực thi.

## Khi dùng

Trả 429 nhất quán, metric theo limiter/key class và cap expensive operation trước khi queue. Với payment/export, rate limit chỉ là lớp admission; vẫn cần idempotency, authorization và concurrency limit.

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
