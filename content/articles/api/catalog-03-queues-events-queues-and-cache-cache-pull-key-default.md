---
id: catalog-03-queues-events-queues-and-cache-cache-pull-key-default
title: Cache::pull($key, $default)
summary: "Tra cứu Cache::pull($key, $default): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, cache-pull-key-default]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# Cache::pull($key, $default)

## Bản chất

`Cache::pull($key, $default)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Rate-limited job / Cache read/write**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$token = Cache::pull('one-time-token:'.$userId);
// Output: trả value hiện tại và xóa key; key không tồn tại thì trả null.
```

**Bản chất.** `pull()` kết hợp đọc và xóa trong một API, nhưng atomic consume/độ nhất quán cạnh tranh phụ thuộc store implementation.

**Khi dùng.** Dùng cho ephemeral hint/token khi mất một lần đọc là chấp nhận được. Với claim exactly-once, dùng DB/lock protocol có ownership rõ.

> [!NOTE]
> Nếu hai consumer cùng claim một token, một consumer có thể xóa value trước khi consumer kia xử lý; cache failover còn có thể làm claim không bền. `pull()` phù hợp hint/nonce mất được, không thay inbox/outbox cho side effect bắt buộc.

## Khi dùng

Dùng cho ephemeral hint/token khi mất một lần đọc là chấp nhận được. Với claim exactly-once, dùng DB/lock protocol có ownership rõ.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Rate-limited job / Cache read/write**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
