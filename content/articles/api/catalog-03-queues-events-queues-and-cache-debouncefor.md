---
id: catalog-03-queues-events-queues-and-cache-debouncefor
title: #[DebounceFor(...)]
summary: "Tra cứu #[DebounceFor(...)]: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, debouncefor]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# #[DebounceFor(...)]

## Bản chất

`#[DebounceFor(...)]` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Payload job, model serialization và missing model / Retry, timeout và uniqueness**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
#[DebounceFor(5)]
final class RebuildProductSearch implements ShouldQueue
{
    public function __construct(public int $productId) {}
}
// Output: các dispatch cùng debounce identity trong 5 giây được gộp theo semantics attribute.
```

**Bản chất.** `DebounceFor` chủ động bỏ các dispatch trung gian trong cửa sổ debounce; nó khác `ShouldBeUnique` ở mục tiêu gộp burst thay vì chỉ chặn duplicate tồn tại.

**Khi dùng.** Dùng cho search projection hoặc refresh cache khi chỉ trạng thái cuối trong burst có giá trị. Không dùng cho payment, audit hoặc command mà mỗi dispatch là một fact riêng.

> [!NOTE]
> Test burst 1/2/10 dispatch, identity khác nhau và worker restart. Không dùng debounce cho command mà mọi lần phát hành đều phải được xử lý.

## Khi dùng

Dùng cho search projection hoặc refresh cache khi chỉ trạng thái cuối trong burst có giá trị. Không dùng cho payment, audit hoặc command mà mỗi dispatch là một fact riêng.

## Khi không dùng

Không dùng debounce cho command mà mọi lần phát hành đều phải được xử lý.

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
