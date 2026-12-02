---
id: catalog-03-queues-events-queues-and-cache-backoff
title: backoff()
summary: "Tra cứu backoff(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, backoff]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# backoff()

## Bản chất

`backoff()` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Payload job, model serialization và missing model / Retry, timeout và uniqueness**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function backoff(): array
{
    return [10, 60, 300];
}
// Output: các attempt retry chờ lần lượt 10s, 60s và 300s theo worker semantics.
```

**Bản chất.** `backoff()` đặt delay giữa các attempt sau exception/release; nó không tăng timeout, không tạo jitter mặc định trong mọi cấu hình và không quyết định lỗi nào được retry.

**Khi dùng.** Dùng delay tăng dần cho dependency tạm lỗi. Chọn tổng retry window nhỏ hơn business deadline và thêm jitter nếu nhiều worker có thể retry đồng thời.

> [!NOTE]
> Khi kiểm tra, lần retry tiếp theo tuân theo backoff đã khai báo và vẫn nằm trong visibility/deadline budget. Backoff dài hơn job deadline chỉ làm backlog kéo dài, không tăng khả năng thành công.

## Khi dùng

Dùng delay tăng dần cho dependency tạm lỗi. Chọn tổng retry window nhỏ hơn business deadline và thêm jitter nếu nhiều worker có thể retry đồng thời.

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
