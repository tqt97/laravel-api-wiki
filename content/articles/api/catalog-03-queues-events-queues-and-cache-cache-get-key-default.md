---
id: catalog-03-queues-events-queues-and-cache-cache-get-key-default
title: Cache::get($key, $default)
summary: "Tra cứu Cache::get($key, $default): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, cache-get-key-default]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# Cache::get($key, $default)

## Bản chất

`Cache::get($key, $default)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Rate-limited job / Cache read/write**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$summary = Cache::get('dashboard:'.$tenantId, []);
// Output: cached value hoặc [] khi key chưa tồn tại; null cần được phân biệt nếu là value hợp lệ.
```

**Bản chất.** `get()` là read-only lookup; nó không load dữ liệu khi miss và không lock callback. Default chỉ áp dụng khi key không có value theo semantics của store.

**Khi dùng.** Dùng khi caller có fallback rõ hoặc muốn cache miss không truy vấn ngay. Key phải chứa tenant/locale/version nếu value khác nhau theo context.

> [!NOTE]
> `get()` không phân biệt được “key thiếu” và “key đang lưu null” nếu caller dùng default mơ hồ; dùng sentinel/default rõ ràng khi hai trạng thái có ý nghĩa khác nhau. Cache miss/outage phải quay về source of truth, không quyết định permission/balance bằng cache.

## Khi dùng

Dùng khi caller có fallback rõ hoặc muốn cache miss không truy vấn ngay. Key phải chứa tenant/locale/version nếu value khác nhau theo context.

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
