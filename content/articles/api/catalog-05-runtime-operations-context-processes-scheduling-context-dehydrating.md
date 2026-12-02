---
id: catalog-05-runtime-operations-context-processes-scheduling-context-dehydrating
title: Context::dehydrating()
summary: "Tra cứu Context::dehydrating(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/context-processes-scheduling.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, context-dehydrating]
related: [catalog-05-runtime-operations-context-processes-scheduling-schedule-alwaysononeserver, catalog-05-runtime-operations-context-processes-scheduling-ononeserver, catalog-05-runtime-operations-context-processes-scheduling-schedule-withoutoverlapping]
updated: 2026-12-02
---
# Context::dehydrating()

## Bản chất

`Context::dehydrating()` là API được tách riêng từ bài **Context, Process và Task Scheduling**. Context nguồn: **Tác vụ chạy dưới phút và deploy / Chọn đúng cơ chế thực thi**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Context::dehydrating(function (array $data): array {
    $data['trace_id'] = Context::get('trace_id');
    return $data;
});

Context::hydrated(function (array $data): void {
    Context::add('trace_id', $data['trace_id'] ?? 'missing');
});
// Output: metadata được biến đổi khi queue job serialize/restore context.
```

**Bản chất.** Hai hook chạy ở boundary dehydrate/hydrate của Context, thường dùng để chọn metadata đi qua queued job. Chúng không biến Context thành storage và không nên serialize object/resource/secret không ổn định.

**Khi dùng.** Dùng cho trace ID hoặc metadata nhỏ cần nối request với job. Giữ schema backward-compatible khi deploy rolling vì producer và worker có thể khác release.

> [!WARNING]
> Khi kiểm tra, job cũ vẫn hydrate được khi field mới vắng mặt và payload không chứa token/PII; callback lỗi có thể làm queue serialization/hydration fail nên phải có fallback rõ.

## Khi dùng

Dùng cho trace ID hoặc metadata nhỏ cần nối request với job. Giữ schema backward-compatible khi deploy rolling vì producer và worker có thể khác release.

## Khi không dùng

Chúng không biến Context thành storage và không nên serialize object/resource/secret không ổn định.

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
