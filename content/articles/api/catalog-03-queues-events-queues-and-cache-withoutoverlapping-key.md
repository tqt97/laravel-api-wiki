---
id: catalog-03-queues-events-queues-and-cache-withoutoverlapping-key
title: WithoutOverlapping($key)
summary: "Tra cứu WithoutOverlapping($key): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, withoutoverlapping-key]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# WithoutOverlapping($key)

## Bản chất

`WithoutOverlapping($key)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Payload job, model serialization và missing model / Retry, timeout và uniqueness**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function middleware(): array
{
    return [new WithoutOverlapping('invoice:'.$this->invoiceId)->expireAfter(120)];
}
// Output: cùng invoice key không được xử lý chồng trong thời gian lock còn hiệu lực.
```

**Bản chất.** `WithoutOverlapping` dùng distributed lock để serialize job có cùng key; lock expiry/crash có thể mở lại key khi job cũ vẫn còn side effect.

**Khi dùng.** Dùng cho cùng resource không được mutate đồng thời. Store phải shared giữa worker và job vẫn cần idempotency/fencing ở domain.

> [!NOTE]
> Khi kiểm tra, hai worker cùng key không chạy critical section đồng thời, còn hai key khác nhau vẫn chạy song song; lock timeout/crash phải có recovery path. `expireAfter()` quá ngắn có thể cho phép overlap; quá dài tạo backlog.

## Khi dùng

Dùng cho cùng resource không được mutate đồng thời. Store phải shared giữa worker và job vẫn cần idempotency/fencing ở domain.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Payload job, model serialization và missing model / Retry, timeout và uniqueness**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
