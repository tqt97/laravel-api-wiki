---
id: catalog-05-runtime-operations-artisan-testing-and-concurrency-mail-fake
title: Mail::fake()
summary: "Tra cứu Mail::fake(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, mail-fake]
related: [catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call, catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue, catalog-05-runtime-operations-artisan-testing-and-concurrency-argument]
updated: 2026-12-02
---
# Mail::fake()

## Bản chất

`Mail::fake()` là API được tách riêng từ bài **Artisan, kiểm thử và Concurrency API**. Context nguồn: **Command prompts, output và isolation / Testing fakes và assertions**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Mail::fake();

$mailer->send(new ReportReadyMail($report));

Mail::assertSent(ReportReadyMail::class);
// Output: mailable được ghi nhận; SMTP/API mail provider không nhận request.
```

**Bản chất.** `Mail::fake()` chặn transport và ghi nhận mailable đã gửi hoặc queue. Nó không kiểm tra deliverability và không tạo message thật ở provider.

**Khi dùng.** Dùng để test recipient, subject, mailable và queue intent. Kết hợp assertion HTML/text khi contract nội dung quan trọng.

> [!NOTE]
> Khi kiểm tra, mailable đúng recipient/queue state; fake assertion passing không phải bằng chứng email đã tới inbox hoặc provider đã accept message.

## Khi dùng

Dùng để test recipient, subject, mailable và queue intent. Kết hợp assertion HTML/text khi contract nội dung quan trọng.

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
