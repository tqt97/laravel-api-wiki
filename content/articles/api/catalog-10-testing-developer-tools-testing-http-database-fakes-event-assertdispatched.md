---
id: catalog-10-testing-developer-tools-testing-http-database-fakes-event-assertdispatched
title: Event::assertDispatched()
summary: "Tra cứu Event::assertDispatched(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Testing & Tools
language: PHP
source: Laravel Framework 13.x / api-catalog/10-testing-developer-tools/testing-http-database-fakes.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, testing-developer-tools, event-assertdispatched]
related: [catalog-10-testing-developer-tools-testing-http-database-fakes-assertcreated, catalog-10-testing-developer-tools-testing-http-database-fakes-assertjsonpath, catalog-10-testing-developer-tools-testing-http-database-fakes-assertdatabasehas]
updated: 2026-12-02
---
# Event::assertDispatched()

## Bản chất

`Event::assertDispatched()` là API được tách riêng từ bài **HTTP, database và fakes**. Context nguồn: **HTTP và database assertions / Outbound và async fakes**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Event::fake([OrderPlaced::class]);
$order = $service->place($payload);

Event::assertDispatched(OrderPlaced::class, fn (OrderPlaced $event) =>
    $event->order->is($order)
);
// Output: event intent/payload được assert; listener của OrderPlaced bị fake và không chạy.
```

**Bản chất.** Partial fake chỉ intercept event được chỉ định; event khác vẫn hoạt động. Listener của event bị fake không tạo side effect.

**Khi dùng.** Dùng để test event payload, count, order hoặc dispatch boundary trong service.

> [!WARNING]
> Fake event có thể che listener, after-commit và projection side effect. Test listener/consumer riêng; dùng integration test nếu listener là phần acceptance criteria.

## Khi dùng

Dùng để test event payload, count, order hoặc dispatch boundary trong service.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [assertCreated()](./catalog-10-testing-developer-tools-testing-http-database-fakes-assertcreated)
- [assertJsonPath()](./catalog-10-testing-developer-tools-testing-http-database-fakes-assertjsonpath)
- [assertDatabaseHas()](./catalog-10-testing-developer-tools-testing-http-database-fakes-assertdatabasehas)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/10-testing-developer-tools/testing-http-database-fakes.md`.
- Bài nguồn: **HTTP, database và fakes**; context: **HTTP và database assertions / Outbound và async fakes**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
