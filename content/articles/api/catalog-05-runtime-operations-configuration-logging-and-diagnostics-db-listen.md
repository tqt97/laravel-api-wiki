---
id: catalog-05-runtime-operations-configuration-logging-and-diagnostics-db-listen
title: DB::listen
summary: "Tra cứu DB::listen: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/configuration-logging-and-diagnostics.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, db-listen]
related: [catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-withcontext, catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-sharecontext, catalog-05-runtime-operations-configuration-logging-and-diagnostics-withexceptions]
updated: 2026-12-02
---
# DB::listen

## Bản chất

`DB::listen` là API được tách riêng từ bài **Configuration, Logging và chẩn đoán**. Context nguồn: **DB telemetry: query events và cumulative threshold / Cache, logging và production diagnosis**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::listen(function (QueryExecuted $query): void {
    if ($query->time > 100) {
        Log::warning('Slow query', [
            'sql' => $query->toRawSql(),
            'time_ms' => $query->time,
        ]);
    }
});

// Output: callback nhận từng query; chỉ log metadata đã redact.
```

**Bản chất.** `DB::listen()` đăng ký observer cho từng query trên connection hiện hành. Đây là telemetry hook, không phải query optimizer và không nên biến thành logging toàn bộ SQL ở production.

**Khi dùng.** Dùng trong diagnostics, test query count hoặc sampling slow query. Redact bindings/PII, giới hạn volume và giải phóng listener nếu đăng ký động trong test.

> [!NOTE]
> Khi kiểm tra, mỗi query phù hợp đều tạo một telemetry event, còn query dưới threshold không tạo cảnh báo; listener không được làm request fail vì logging exception.

## Khi dùng

Dùng trong diagnostics, test query count hoặc sampling slow query. Redact bindings/PII, giới hạn volume và giải phóng listener nếu đăng ký động trong test.

## Khi không dùng

Đây là telemetry hook, không phải query optimizer và không nên biến thành logging toàn bộ SQL ở production.

## API liên quan

- [Log::withContext(...)](./catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-withcontext)
- [Log::shareContext(...)](./catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-sharecontext)
- [withExceptions(...)](./catalog-05-runtime-operations-configuration-logging-and-diagnostics-withexceptions)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/configuration-logging-and-diagnostics.md`.
- Bài nguồn: **Configuration, Logging và chẩn đoán**; context: **DB telemetry: query events và cumulative threshold / Cache, logging và production diagnosis**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
