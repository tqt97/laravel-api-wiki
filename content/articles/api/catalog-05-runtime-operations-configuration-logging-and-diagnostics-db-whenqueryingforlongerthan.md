---
id: catalog-05-runtime-operations-configuration-logging-and-diagnostics-db-whenqueryingforlongerthan
title: DB::whenQueryingForLongerThan(...)
summary: "Tra cứu DB::whenQueryingForLongerThan(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/configuration-logging-and-diagnostics.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, db-whenqueryingforlongerthan]
related: [catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-withcontext, catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-sharecontext, catalog-05-runtime-operations-configuration-logging-and-diagnostics-withexceptions]
updated: 2026-12-02
---
# DB::whenQueryingForLongerThan(...)

## Bản chất

`DB::whenQueryingForLongerThan(...)` là API được tách riêng từ bài **Configuration, Logging và chẩn đoán**. Context nguồn: **DB telemetry: query events và cumulative threshold / Cache, logging và production diagnosis**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::whenQueryingForLongerThan(500, function ($connection, QueryExecuted $event): void {
    Log::warning('Database budget exceeded', [
        'connection' => $connection->getName(),
        'last_query_ms' => $event->time,
    ]);
});
// Output: callback chạy khi cumulative query time của connection vượt 500ms trong execution hiện tại.
```

**Bản chất.** `whenQueryingForLongerThan()` theo dõi tổng thời gian query trong execution rồi gọi callback khi ngân sách vượt ngưỡng; `$event->time` vẫn là thời lượng query vừa kết thúc, không phải tổng.

**Khi dùng.** Dùng để phát hiện request/job có DB budget vượt SLO. Kết hợp `DB::listen()` khi cần fingerprint từng query; không dùng callback này để chẩn đoán index hoặc đo toàn bộ latency HTTP.

> [!WARNING]
> Khi kiểm tra, phải phân biệt một query cuối chậm với cumulative budget đã vượt; log callback phải rate-limit/redact và không được query thêm database, nếu không telemetry tự làm tăng DB time.

| Câu hỏi | Công cụ | Điều công cụ không chứng minh |
| --- | --- | --- |
| Config nào đã load? | `config:show`, deploy diagnostics | Không nên public secret/config nội bộ |
| Request/job nào tạo log? | Correlation ID + structured context | Không bảo đảm tracing xuyên service nếu chưa propagate |
| Query nào chậm? | `DB::listen`, `whenQueryingForLongerThan` | Không tự chỉ ra index/root cause |
| App đang lỗi gì? | Laravel exception reporting + log channel | Không thay alerting, SLO, retention hoặc incident workflow |
| Worker dùng config mới chưa? | Restart/reload worker có kiểm soát | Worker hiện hữu có thể đang giữ config/service state cũ |

## Khi dùng

Dùng để phát hiện request/job có DB budget vượt SLO. Kết hợp `DB::listen()` khi cần fingerprint từng query; không dùng callback này để chẩn đoán index hoặc đo toàn bộ latency HTTP.

## Khi không dùng

| `config:show`, deploy diagnostics | Không nên public secret/config nội bộ | | Request/job nào tạo log?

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
