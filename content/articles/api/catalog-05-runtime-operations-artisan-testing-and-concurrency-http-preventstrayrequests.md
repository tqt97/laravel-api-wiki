---
id: catalog-05-runtime-operations-artisan-testing-and-concurrency-http-preventstrayrequests
title: Http::preventStrayRequests()
summary: "Tra cứu Http::preventStrayRequests(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, http-preventstrayrequests]
related: [catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call, catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue, catalog-05-runtime-operations-artisan-testing-and-concurrency-argument]
updated: 2026-12-02
---
# Http::preventStrayRequests()

## Bản chất

`Http::preventStrayRequests()` là API được tách riêng từ bài **Artisan, kiểm thử và Concurrency API**. Context nguồn: **Command prompts, output và isolation / Testing fakes và assertions**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Http::preventStrayRequests();
Http::fake(['https://billing.test/*' => Http::response(['ok' => true])]);

$billing->sync($invoice);

Http::assertSentCount(1);
// Output: request ngoài fake map throw exception; outbound traffic ngoài test bị chặn.
```

**Bản chất.** `preventStrayRequests()` biến outbound HTTP chưa được fake thành lỗi thay vì cho phép network thật. Nó là safety net, còn `Http::fake()` mới định nghĩa response giả.

**Khi dùng.** Bật trong test suite để phát hiện URL mới chưa có fixture; khai báo fake theo host/path và assert method, headers, body và retry.

> [!NOTE]
> Khi kiểm tra, request ngoài allowlist fail rõ ràng thay vì gọi Internet; đừng fake quá rộng bằng `*` nếu test cần phát hiện nhầm host hoặc rò credential.

## Khi dùng

Bật trong test suite để phát hiện URL mới chưa có fixture; khai báo fake theo host/path và assert method, headers, body và retry.

## Khi không dùng

> [!NOTE] > Khi kiểm tra, request ngoài allowlist fail rõ ràng thay vì gọi Internet; đừng fake quá rộng bằng `*` nếu test cần phát hiện nhầm host hoặc rò credential.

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
