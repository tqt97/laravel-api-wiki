---
id: catalog-05-runtime-operations-context-processes-scheduling-context-scope
title: Context::scope()
summary: "Tra cứu Context::scope(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/context-processes-scheduling.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, context-scope]
related: [catalog-05-runtime-operations-context-processes-scheduling-schedule-alwaysononeserver, catalog-05-runtime-operations-context-processes-scheduling-ononeserver, catalog-05-runtime-operations-context-processes-scheduling-schedule-withoutoverlapping]
updated: 2026-12-02
---
# Context::scope()

## Bản chất

`Context::scope()` là API được tách riêng từ bài **Context, Process và Task Scheduling**. Context nguồn: **Tác vụ chạy dưới phút và deploy / Chọn đúng cơ chế thực thi**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Context::add('request_id', (string) Str::uuid());

$requestId = Context::get('request_id');
$result = Context::scope(['tenant_id' => $tenantId], function () {
    return Context::all();
});

// Output: scope tạm khôi phục context cũ sau callback.
```

**Bản chất.** `Context` là metadata store gắn với execution lifecycle; Laravel có thể đưa public context vào log và hydrate/dehydrate qua queued job. Nó không đảm bảo persistence khi process chết.

**Khi dùng.** Dùng cho request ID, tenant marker đã được kiểm chứng và tracing metadata. Không lưu password/token/PII nhạy cảm; `hidden` chỉ ẩn khỏi một số output, không phải encryption.

> [!NOTE]
> Khi kiểm tra, context trong `scope()` được khôi phục sau callback và key được thêm/đọc đúng scope; hidden context vẫn phải được xem như dữ liệu nhạy cảm cần redact/serialize có chủ đích.

## Khi dùng

Dùng cho request ID, tenant marker đã được kiểm chứng và tracing metadata. Không lưu password/token/PII nhạy cảm; `hidden` chỉ ẩn khỏi một số output, không phải encryption.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Schedule::alwaysOnOneServer()](./catalog-05-runtime-operations-context-processes-scheduling-schedule-alwaysononeserver)
- [onOneServer()](./catalog-05-runtime-operations-context-processes-scheduling-ononeserver)
- [Schedule::withoutOverlapping(...)](./catalog-05-runtime-operations-context-processes-scheduling-schedule-withoutoverlapping)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/context-processes-scheduling.md`.
- Bài nguồn: **Context, Process và Task Scheduling**; context: **Tác vụ chạy dưới phút và deploy / Chọn đúng cơ chế thực thi**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
