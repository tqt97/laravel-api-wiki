---
id: catalog-02-http-security-exception-reporting-and-rendering-dontreportduplicates
title: dontReportDuplicates()
summary: "Tra cứu dontReportDuplicates(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/exception-reporting-and-rendering.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, dontreportduplicates]
related: [catalog-02-http-security-exception-reporting-and-rendering-report-e, catalog-02-http-security-exception-reporting-and-rendering-abort-404, catalog-02-http-security-exception-reporting-and-rendering-dontreport]
updated: 2026-12-02
---
# dontReportDuplicates()

## Bản chất

`dontReportDuplicates()` là API được tách riêng từ bài **Exception reporting, rendering và HTTP error contract**. Context nguồn: **Cấu hình callbacks trong Laravel 13 / `dontReport`, throttling và chống log storm**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$exceptions->dontReportDuplicates();
// Output: cùng một exception instance chỉ được report một lần trong lifecycle xử lý.
```

**Bản chất.** `dontReportDuplicates()` chống report lặp của cùng exception instance; nó không deduplicate các exception khác nhau có cùng message, request hoặc fingerprint.

**Khi dùng.** Dùng khi exception được report ở nhiều boundary như service, job và handler nhưng vẫn muốn giữ một event. Với error tracker cần grouping theo fingerprint, cấu hình deduplication ở tracker riêng.

> [!NOTE]
> Test cùng object được report hai lần và hai object có cùng message. Không coi API này là cơ chế chống log storm hoặc thay thế throttling/alert policy.

## Khi dùng

Dùng khi exception được report ở nhiều boundary như service, job và handler nhưng vẫn muốn giữ một event. Với error tracker cần grouping theo fingerprint, cấu hình deduplication ở tracker riêng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [report($e)](./catalog-02-http-security-exception-reporting-and-rendering-report-e)
- [abort(404)](./catalog-02-http-security-exception-reporting-and-rendering-abort-404)
- [dontReport()](./catalog-02-http-security-exception-reporting-and-rendering-dontreport)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/exception-reporting-and-rendering.md`.
- Bài nguồn: **Exception reporting, rendering và HTTP error contract**; context: **Cấu hình callbacks trong Laravel 13 / `dontReport`, throttling và chống log storm**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
