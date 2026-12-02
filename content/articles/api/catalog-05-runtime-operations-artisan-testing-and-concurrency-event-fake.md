---
id: catalog-05-runtime-operations-artisan-testing-and-concurrency-event-fake
title: Event::fake()
summary: "Tra cứu Event::fake(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, event-fake]
related: [catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call, catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue, catalog-05-runtime-operations-artisan-testing-and-concurrency-argument]
updated: 2026-12-02
---
# Event::fake()

## Bản chất

`Event::fake()` là API được tách riêng từ bài **Artisan, kiểm thử và Concurrency API**. Context nguồn: **Command prompts, output và isolation / Testing fakes và assertions**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Event::fake([ReportRebuilt::class]);

$service->rebuild($reportId);

Event::assertDispatched(ReportRebuilt::class);
// Output: event được ghi nhận, listener của event này không chạy trong scope fake.
```

**Bản chất.** `Event::fake()` ngăn event dispatcher gọi listener/observer và ghi nhận event. Fake toàn cục có thể làm thay đổi kết quả tạo model nếu factory phụ thuộc observer.

**Khi dùng.** Dùng `Event::fake([SpecificEvent::class])` hoặc `fakeFor()` để kiểm tra event contract mà vẫn cho các event khác chạy. Test listener/observer bằng test riêng khi cần.

> [!NOTE]
> Khi kiểm tra, event đúng class/payload được dispatch và listener bị chặn đúng phạm vi; tạo fixture trước khi fake nếu fixture cần observer thật.

## Khi dùng

Dùng `Event::fake([SpecificEvent::class])` hoặc `fakeFor()` để kiểm tra event contract mà vẫn cho các event khác chạy. Test listener/observer bằng test riêng khi cần.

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
