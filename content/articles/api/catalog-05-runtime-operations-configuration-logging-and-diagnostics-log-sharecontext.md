---
id: catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-sharecontext
title: Log::shareContext(...)
summary: "Tra cứu Log::shareContext(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/configuration-logging-and-diagnostics.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, log-sharecontext]
related: [catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-withcontext, catalog-05-runtime-operations-configuration-logging-and-diagnostics-withexceptions, catalog-05-runtime-operations-configuration-logging-and-diagnostics-db-listen]
updated: 2026-12-02
---
# Log::shareContext(...)

## Bản chất

`Log::shareContext(...)` là API được tách riêng từ bài **Configuration, Logging và chẩn đoán**. Context nguồn: **Nhận diện Laravel Cloud ở runtime / Logging: channel, level và context**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Log::withContext(['request_id' => $requestId])->warning('Invoice retrying', [
    'invoice_id' => $invoiceId,
]);

Log::shareContext(['release' => $releaseId]);
// Output: context được gắn vào logger hiện tại hoặc chia cho các logger/channel được resolve sau đó.
```

**Bản chất.** `withContext()` bổ sung metadata cho logger/channel hiện tại; `shareContext()` chia metadata qua các channel được resolve trong scope ứng dụng. Đây là logging context, không phải distributed-tracing propagation hoặc durable audit record.

**Khi dùng.** Dùng `withContext()` cho request/job-local correlation ID; dùng `shareContext()` khi mọi channel trong cùng lifecycle cần cùng release/tenant marker. Gắn lifecycle cleanup rõ ràng trong Octane/queue worker.

> [!WARNING]
> Khi kiểm tra, log ở channel đích có correlation ID nhưng không có token/password/PII dư thừa; test nhiều request trên cùng worker để chắc context cũ không rò sang actor tiếp theo.

## Khi dùng

Dùng `withContext()` cho request/job-local correlation ID; dùng `shareContext()` khi mọi channel trong cùng lifecycle cần cùng release/tenant marker. Gắn lifecycle cleanup rõ ràng trong Octane/queue worker.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Log::withContext(...)](./catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-withcontext)
- [withExceptions(...)](./catalog-05-runtime-operations-configuration-logging-and-diagnostics-withexceptions)
- [DB::listen](./catalog-05-runtime-operations-configuration-logging-and-diagnostics-db-listen)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/configuration-logging-and-diagnostics.md`.
- Bài nguồn: **Configuration, Logging và chẩn đoán**; context: **Nhận diện Laravel Cloud ở runtime / Logging: channel, level và context**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
