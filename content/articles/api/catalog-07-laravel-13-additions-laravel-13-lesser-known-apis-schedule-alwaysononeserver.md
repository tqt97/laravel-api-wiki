---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-schedule-alwaysononeserver
title: Schedule::alwaysOnOneServer()
summary: "Tra cứu Schedule::alwaysOnOneServer(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, schedule-alwaysononeserver, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models]
updated: 2026-12-02
---
# Schedule::alwaysOnOneServer()

## Bản chất

`Schedule::alwaysOnOneServer()` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **JSON:API resources và discovery / Cache TTL và scheduler coordination**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Schedule::alwaysOnOneServer();

Schedule::command('billing:reconcile')->everyFiveMinutes();
// Output: task đủ điều kiện định nghĩa sau đó mặc định dùng single-server lock.
```

**Bản chất.** `alwaysOnOneServer()` đặt default để scheduled task chạy trên một node trong cluster scheduler. Việc chọn node dựa vào shared lock store và identity event; nó không biến task thành exactly-once.

**Khi dùng.** Dùng khi nhiều scheduler node cùng tick và task không nên được mỗi node dispatch một lần. Gọi trước các task cần default; bảo đảm lock store dùng chung và identity ổn định.

> [!IMPORTANT]
> Nếu lock store không shared, mỗi node có thể tưởng mình là node duy nhất. Task vẫn phải idempotent vì process có thể chết sau side effect nhưng trước khi lock state được quan sát đầy đủ.

## Khi dùng

Dùng khi nhiều scheduler node cùng tick và task không nên được mỗi node dispatch một lần. Gọi trước các task cần default; bảo đảm lock store dùng chung và identity ổn định.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [model()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model)
- [modelOrFail()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail)
- [models()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md`.
- Bài nguồn: **Các API Laravel 13 ít được chú ý**; context: **JSON:API resources và discovery / Cache TTL và scheduler coordination**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
