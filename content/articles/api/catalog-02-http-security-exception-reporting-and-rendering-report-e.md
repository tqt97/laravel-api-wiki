---
id: catalog-02-http-security-exception-reporting-and-rendering-report-e
title: report($e)
summary: "Tra cứu report($e): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/exception-reporting-and-rendering.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, report-e]
related: [catalog-02-http-security-exception-reporting-and-rendering-abort-404, catalog-02-http-security-exception-reporting-and-rendering-dontreport, catalog-02-http-security-exception-reporting-and-rendering-dontreportduplicates]
updated: 2026-12-02
---
# report($e)

## Bản chất

`report($e)` là API được tách riêng từ bài **Exception reporting, rendering và HTTP error contract**. Context nguồn: **Bảng tổng quan API / Report và render là hai việc khác nhau**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
try {
    $payment->capture();
} catch (PaymentProviderUnavailable $e) {
    report($e);

    return response()->json([
        'message' => 'Payment provider is temporarily unavailable.',
    ], 503);
}

// Output: exception được gửi tới reporter; response vẫn do caller tạo.
```

**Bản chất.** `report($e)` chỉ ghi nhận lỗi/telemetry và không biến lỗi thành response thành công. Nó không tự retry, rollback hoặc thay thế response renderer.

**Khi dùng.** Gọi ở boundary đã chọn recovery contract; tránh report cùng exception nhiều lần nếu handler sau đó cũng tự report. Không gửi token, SQL, raw provider body hoặc PII dư thừa vào context.

> [!NOTE]
> Assert `report($e)` không đổi status/body và không nuốt exception contract của caller. Context gửi reporter phải redact token, cookie, authorization header, SQL bind và provider body trước khi logger/error tracker nhận.

## Khi dùng

Gọi ở boundary đã chọn recovery contract; tránh report cùng exception nhiều lần nếu handler sau đó cũng tự report. Không gửi token, SQL, raw provider body hoặc PII dư thừa vào context.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [abort(404)](./catalog-02-http-security-exception-reporting-and-rendering-abort-404)
- [dontReport()](./catalog-02-http-security-exception-reporting-and-rendering-dontreport)
- [dontReportDuplicates()](./catalog-02-http-security-exception-reporting-and-rendering-dontreportduplicates)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/exception-reporting-and-rendering.md`.
- Bài nguồn: **Exception reporting, rendering và HTTP error contract**; context: **Bảng tổng quan API / Report và render là hai việc khác nhau**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
