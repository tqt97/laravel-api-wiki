---
id: catalog-05-runtime-operations-artisan-testing-and-concurrency-notification-fake
title: Notification::fake()
summary: "Tra cứu Notification::fake(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, notification-fake]
related: [catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call, catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue, catalog-05-runtime-operations-artisan-testing-and-concurrency-argument]
updated: 2026-12-02
---
# Notification::fake()

## Bản chất

`Notification::fake()` là API được tách riêng từ bài **Artisan, kiểm thử và Concurrency API**. Context nguồn: **Command prompts, output và isolation / Testing fakes và assertions**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Notification::fake();

$service->notifyReportReady($user, $report);

Notification::assertSentTo($user, ReportReadyNotification::class);
// Output: notification được ghi nhận cho đúng notifiable; provider SMS/mail không bị gọi.
```

**Bản chất.** `Notification::fake()` thay notification channel manager bằng recorder. Nó kiểm tra notification, recipient và channel/queued intent nhưng không chứng minh provider đã deliver.

**Khi dùng.** Dùng cho application orchestration và channel selection; test `toMail()`/`toArray()` riêng để kiểm tra nội dung, test provider integration để kiểm tra delivery.

> [!NOTE]
> Khi kiểm tra, phải kiểm tra recipient và channel; notification queue có thể tạo duplicate khi retry nên handler/provider cần idempotency hoặc deduplication phù hợp.

## Khi dùng

Dùng cho application orchestration và channel selection; test `toMail()`/`toArray()` riêng để kiểm tra nội dung, test provider integration để kiểm tra delivery.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Artisan::call(...)](./catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call)
- [Artisan::queue(...)](./catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue)
- [argument()](./catalog-05-runtime-operations-artisan-testing-and-concurrency-argument)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md`.
- Bài nguồn: **Artisan, kiểm thử và Concurrency API**; context: **Command prompts, output và isolation / Testing fakes và assertions**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
