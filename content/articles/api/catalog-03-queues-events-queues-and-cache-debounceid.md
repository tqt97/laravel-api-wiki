---
id: catalog-03-queues-events-queues-and-cache-debounceid
title: debounceId()
summary: "Tra cứu debounceId(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, debounceid]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# debounceId()

## Bản chất

`debounceId()` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Event sau commit / API mở rộng trong phiên bản hiện hành**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function debounceId(): string
{
    return 'product:'.$this->productId;
}
// Output: mọi event của cùng product dùng chung debounce identity.
```

**Bản chất.** `debounceId()` xác định nhóm event/job được gộp; identity sai scope có thể gộp hai resource khác nhau hoặc không gộp được burst mong muốn.

**Khi dùng.** Dùng key domain ổn định như tenant/resource ID, không dùng timestamp/random ID. Handler vẫn phải đọc state hiện tại và idempotent.

> [!NOTE]
> `debounceId()` sai scope có thể gộp event của hai tenant hoặc tách một aggregate thành nhiều stream. Key phải ổn định theo tenant/resource; vì intermediate event bị bỏ, không dùng cho ledger, audit hoặc mỗi-command side effect.

## Khi dùng

Dùng key domain ổn định như tenant/resource ID, không dùng timestamp/random ID. Handler vẫn phải đọc state hiện tại và idempotent.

## Khi không dùng

Key phải ổn định theo tenant/resource; vì intermediate event bị bỏ, không dùng cho ledger, audit hoặc mỗi-command side effect.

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
