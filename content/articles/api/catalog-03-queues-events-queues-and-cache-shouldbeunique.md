---
id: catalog-03-queues-events-queues-and-cache-shouldbeunique
title: ShouldBeUnique
summary: "Tra cứu ShouldBeUnique: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, shouldbeunique]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# ShouldBeUnique

## Bản chất

`ShouldBeUnique` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Payload job, model serialization và missing model / Retry, timeout và uniqueness**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class RebuildCustomerProjection implements ShouldQueue, ShouldBeUnique
{
    public int $uniqueFor = 300;

    public function uniqueId(): string
    {
        return 'customer:'.$this->customerId;
    }
}
// Output: dispatch trùng cùng uniqueId bị chặn trong thời gian unique lock còn hiệu lực.
```

**Bản chất.** `ShouldBeUnique` khóa ở thời điểm dispatch để không tạo nhiều job cùng identity trong khoảng unique lock. Nó không ngăn redelivery sau crash, duplicate sau lock expiry hoặc hai handler chạy chồng nếu correctness boundary đã vượt qua unique lock.

**Khi dùng.** Dùng khi các dispatch trùng trong burst chỉ cần một job đại diện, như rebuild projection/cache. Identity phải bao gồm tenant/resource scope; nếu mọi job đều là fact bắt buộc, không dùng unique để “giảm tải”.

> [!WARNING]
> Khi kiểm tra, hai producer dispatch cùng identity chỉ tạo một job trong thời gian unique lock còn hiệu lực; lock phải được nhìn thấy trên cùng shared cache store và được release/expire sau failure. Cache outage không được biến thành giả định exactly-once; domain vẫn cần idempotency/conditional write.

## Khi dùng

Dùng khi các dispatch trùng trong burst chỉ cần một job đại diện, như rebuild projection/cache. Identity phải bao gồm tenant/resource scope; nếu mọi job đều là fact bắt buộc, không dùng unique để “giảm tải”.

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
