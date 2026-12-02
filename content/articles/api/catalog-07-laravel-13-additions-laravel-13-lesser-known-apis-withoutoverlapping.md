---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-withoutoverlapping
title: withoutOverlapping()
summary: "Tra cứu withoutOverlapping(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, withoutoverlapping, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models]
updated: 2026-12-02
---
# withoutOverlapping()

## Bản chất

`withoutOverlapping()` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **JSON:API resources và discovery / Cache TTL và scheduler coordination**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Schedule::command('reports:build')
    ->everyMinute()
    ->withoutOverlapping(10);
// Output: lần chạy mới bị bỏ qua khi lock của task còn hiệu lực; TTL lock tối đa 10 phút.
```

**Bản chất.** `withoutOverlapping()` tạo mutex cho cùng scheduled event, ngăn lần chạy mới bắt đầu khi lần trước còn lock. Tham số phút là thời gian lock tối đa, không phải timeout để process hiện tại bị kill.

**Khi dùng.** Dùng khi cùng command không thể chạy song song do tranh chấp tài nguyên hoặc side effect. Chọn TTL lớn hơn runtime bình thường nhưng có recovery cho job chết; kết hợp idempotency và unique business key.

> [!WARNING]
> TTL quá ngắn cho phép overlap khi task vẫn chạy; TTL quá dài có thể block task sau crash. API không bảo đảm retry, delivery hay exactly-once, và không thay `alwaysOnOneServer()` trong cluster.

## Khi dùng

Dùng khi cùng command không thể chạy song song do tranh chấp tài nguyên hoặc side effect. Chọn TTL lớn hơn runtime bình thường nhưng có recovery cho job chết; kết hợp idempotency và unique business key.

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
