---
id: catalog-10-testing-developer-tools-testing-http-database-fakes-notification-fake
title: Notification::fake()
summary: "Tra cứu Notification::fake(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Testing & Tools
language: PHP
source: Laravel Framework 13.x / api-catalog/10-testing-developer-tools/testing-http-database-fakes.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, testing-developer-tools, notification-fake]
related: [catalog-10-testing-developer-tools-testing-http-database-fakes-assertcreated, catalog-10-testing-developer-tools-testing-http-database-fakes-assertjsonpath, catalog-10-testing-developer-tools-testing-http-database-fakes-assertdatabasehas]
updated: 2026-12-02
---
# Notification::fake()

## Bản chất

`Notification::fake()` là API được tách riêng từ bài **HTTP, database và fakes**. Context nguồn: **HTTP và database assertions / Outbound và async fakes**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Notification::fake();
$user->notify(new InvoiceReadyNotification($invoice));

Notification::assertSentTo($user, InvoiceReadyNotification::class);
// Output: notification intent và recipient được assert; channel/provider không chạy.
```

**Bản chất.** Notification fake intercept manager, không render mail, insert database notification hay broadcast thật.

**Khi dùng.** Dùng để assert recipient, notification class, channel routing và count.

> [!NOTE]
> Test `toMail()`/`toDatabase()`/`toBroadcast()` riêng nếu payload schema là contract. Fake không chứng minh provider acceptance hoặc user delivery.

## Khi dùng

Dùng để assert recipient, notification class, channel routing và count.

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
