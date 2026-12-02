---
id: catalog-27-events-observers-model-events-observers-and-dispatch-dispatchafterresponse
title: dispatchAfterResponse()
summary: "Tra cứu dispatchAfterResponse(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Events & Observers
language: PHP
source: Laravel Framework 13.x / api-catalog/27-events-observers/model-events-observers-and-dispatch.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, events-observers, dispatchafterresponse]
related: [catalog-27-events-observers-model-events-observers-and-dispatch-creating, catalog-27-events-observers-model-events-observers-and-dispatch-created, catalog-27-events-observers-model-events-observers-and-dispatch-updating]
updated: 2026-12-02
---
# dispatchAfterResponse()

## Bản chất

`dispatchAfterResponse()` là API được tách riêng từ bài **Model events, observers và dispatch**. Context nguồn: **Observer và quiet mode / After commit và domain dispatch**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
dispatchAfterResponse(new RebuildSmallCache($user->getKey()));
// Output: callback/job bắt đầu sau khi response gửi; process chết trước đó có thể làm work bị mất.
```

**Bản chất.** API trì hoãn work trong process hiện tại sau response. Nó giảm user-visible latency nhưng không có durability như queue broker và không phù hợp work critical.

**Khi dùng.** Chỉ dùng cho cache warm nhỏ, logging phụ hoặc cleanup có thể bỏ qua/chạy lại. Email, payment, search indexing, webhook và audit quan trọng cần queue/outbox durable.

> [!WARNING]
> Khi kiểm tra, kill process sau response nhưng trước callback; work có thể mất và phải được xem là expected limitation, vì vậy không dùng API này cho side effect critical.

## Khi dùng

Chỉ dùng cho cache warm nhỏ, logging phụ hoặc cleanup có thể bỏ qua/chạy lại. Email, payment, search indexing, webhook và audit quan trọng cần queue/outbox durable.

## Khi không dùng

> [!WARNING] > Khi kiểm tra, kill process sau response nhưng trước callback; work có thể mất và phải được xem là expected limitation, vì vậy không dùng API này cho side effect critical.

## API liên quan

- [creating](./catalog-27-events-observers-model-events-observers-and-dispatch-creating)
- [created](./catalog-27-events-observers-model-events-observers-and-dispatch-created)
- [updating](./catalog-27-events-observers-model-events-observers-and-dispatch-updating)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/27-events-observers/model-events-observers-and-dispatch.md`.
- Bài nguồn: **Model events, observers và dispatch**; context: **Observer và quiet mode / After commit và domain dispatch**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
