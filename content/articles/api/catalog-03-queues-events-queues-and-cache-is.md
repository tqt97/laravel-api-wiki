---
id: catalog-03-queues-events-queues-and-cache-is
title: is()
summary: "Tra cứu is(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, is]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# is()

## Bản chất

`is()` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Event sau commit / API mở rộng trong phiên bản hiện hành**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$same = $job->podcast->is($podcast);
// Output: true khi hai model cùng type và cùng primary key; không so sánh toàn bộ attribute.
```

**Bản chất.** Eloquent `is()` so model identity theo table/connection/key semantics, không chứng minh actor được authorize hoặc row đang có attribute mới nhất.

**Khi dùng.** Dùng trong fake assertion hoặc kiểm tra model identity sau serialization. Query lại state và chạy policy riêng khi correctness phụ thuộc dữ liệu hiện tại.

> [!NOTE]
> `is()` chỉ trả lời “cùng identity Eloquent” theo type/table/connection/key; hai object có cùng ID nhưng attribute stale vẫn trả true. Dùng `refresh()`/query và policy riêng khi quyết định phụ thuộc state hoặc quyền hiện tại.

## Khi dùng

Dùng trong fake assertion hoặc kiểm tra model identity sau serialization. Query lại state và chạy policy riêng khi correctness phụ thuộc dữ liệu hiện tại.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Event sau commit / API mở rộng trong phiên bản hiện hành**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
