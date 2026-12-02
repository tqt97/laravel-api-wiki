---
id: catalog-03-queues-events-queues-and-cache-cache-touch-key-ttl
title: Cache::touch($key, $ttl)
summary: "Tra cứu Cache::touch($key, $ttl): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, cache-touch-key-ttl]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# Cache::touch($key, $ttl)

## Bản chất

`Cache::touch($key, $ttl)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Rate-limited job / Cache read/write**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$refreshed = Cache::touch('session-hint:'.$sessionId, now()->addMinutes(30));
// Output: true khi TTL của key hiện hữu được gia hạn; value không bị đọc/ghi lại.
```

**Bản chất.** `touch()` chỉ gia hạn TTL của key hiện hữu, không tạo value mới và không đảm bảo driver nào cũng hỗ trợ giống nhau.

**Khi dùng.** Dùng cho lease hint/session marker khi store contract đã được kiểm tra. Không dùng để gia hạn lock; lock có owner/lease semantics riêng.

> [!NOTE]
> `touch()` trên key thiếu có thể trả `false` và không tạo marker; custom driver có thể khác về TTL precision. Nó chỉ kéo dài value thường, không giữ owner token, nên lock lease phải dùng `Cache::lock()`.

## Khi dùng

Dùng cho lease hint/session marker khi store contract đã được kiểm tra. Không dùng để gia hạn lock; lock có owner/lease semantics riêng.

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
