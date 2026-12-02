---
id: catalog-03-queues-events-queues-and-cache-throttlesexceptions
title: ThrottlesExceptions
summary: "Tra cứu ThrottlesExceptions: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, throttlesexceptions]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# ThrottlesExceptions

## Bản chất

`ThrottlesExceptions` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Payload job, model serialization và missing model / Retry, timeout và uniqueness**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function middleware(): array
{
    return [
        (new ThrottlesExceptions(10, 5 * 60))
            ->backoff(60)
            ->by('provider:'.$this->providerId),
    ];
}
// Output: sau ngưỡng exception, các attempt tiếp theo bị throttle theo key/provider thay vì retry dồn.
```

**Bản chất.** `ThrottlesExceptions` làm chậm job sau nhiều exception trong một khoảng thời gian, khác `RateLimited` ở chỗ nó phản ứng với lỗi thay vì quota bình thường. Nó không phải circuit breaker hoàn chỉnh và không phân biệt đúng/sai nếu mọi exception đều bị gom cùng key.

**Khi dùng.** Dùng để giảm retry storm khi provider đang lỗi liên tục. Chọn key theo dependency/tenant phù hợp, kết hợp timeout, fallback và alert; exception cần phân loại để lỗi validation không làm khóa toàn provider.

> [!WARNING]
> Khi kiểm tra, exception burst cùng key bị throttle, key khác tenant không bị ảnh hưởng và throttle reset đúng thời điểm. Nếu `by()` quá rộng, một tenant lỗi có thể làm chậm mọi tenant; nếu quá hẹp, provider vẫn bị retry storm.

## Khi dùng

Dùng để giảm retry storm khi provider đang lỗi liên tục. Chọn key theo dependency/tenant phù hợp, kết hợp timeout, fallback và alert; exception cần phân loại để lỗi validation không làm khóa toàn provider.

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
