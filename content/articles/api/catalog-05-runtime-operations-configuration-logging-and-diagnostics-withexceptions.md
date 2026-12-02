---
id: catalog-05-runtime-operations-configuration-logging-and-diagnostics-withexceptions
title: withExceptions(...)
summary: "Tra cứu withExceptions(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/configuration-logging-and-diagnostics.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, withexceptions]
related: [catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-withcontext, catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-sharecontext, catalog-05-runtime-operations-configuration-logging-and-diagnostics-db-listen]
updated: 2026-12-02
---
# withExceptions(...)

## Bản chất

`withExceptions(...)` là API được tách riêng từ bài **Configuration, Logging và chẩn đoán**. Context nguồn: **Logging: channel, level và context / Log exception và correlation ID**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
->withExceptions(function (Exceptions $exceptions): void {
    $exceptions->reportable(fn (PaymentGatewayUnavailable $e) => true);
    $exceptions->renderable(fn (PaymentGatewayUnavailable $e, $request) =>
        response()->json(['error' => 'payment_unavailable'], 503)
    );
})
// Output: exception được report/render theo policy; response không lộ message/provider detail nội bộ.
```

**Bản chất.** `withExceptions()` cấu hình exception pipeline: reporting, rendering, throttling và duplicate suppression. `reportable` quyết định observability; `renderable` quyết định HTTP response contract, không tự retry transaction hoặc notify provider.

**Khi dùng.** Dùng để đặt policy ở application bootstrap và giữ response theo content negotiation. Giữ domain exception riêng với lỗi hạ tầng để status, log level và retry decision không bị trộn.

> [!NOTE]
> Khi kiểm tra, cùng exception có report đúng số lần và response đúng media type/status; không trả `$e->getMessage()`/stack trace cho client nếu message có secret, path hoặc provider payload.

## Khi dùng

Dùng để đặt policy ở application bootstrap và giữ response theo content negotiation. Giữ domain exception riêng với lỗi hạ tầng để status, log level và retry decision không bị trộn.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Log::withContext(...)](./catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-withcontext)
- [Log::shareContext(...)](./catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-sharecontext)
- [DB::listen](./catalog-05-runtime-operations-configuration-logging-and-diagnostics-db-listen)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/configuration-logging-and-diagnostics.md`.
- Bài nguồn: **Configuration, Logging và chẩn đoán**; context: **Logging: channel, level và context / Log exception và correlation ID**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
