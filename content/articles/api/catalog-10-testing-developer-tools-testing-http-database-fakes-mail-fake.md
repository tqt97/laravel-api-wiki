---
id: catalog-10-testing-developer-tools-testing-http-database-fakes-mail-fake
title: Mail::fake()
summary: "Tra cứu Mail::fake(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Testing & Tools
language: PHP
source: Laravel Framework 13.x / api-catalog/10-testing-developer-tools/testing-http-database-fakes.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, testing-developer-tools, mail-fake]
related: [catalog-10-testing-developer-tools-testing-http-database-fakes-assertcreated, catalog-10-testing-developer-tools-testing-http-database-fakes-assertjsonpath, catalog-10-testing-developer-tools-testing-http-database-fakes-assertdatabasehas]
updated: 2026-12-02
---
# Mail::fake()

## Bản chất

`Mail::fake()` là API được tách riêng từ bài **HTTP, database và fakes**. Context nguồn: **HTTP và database assertions / Outbound và async fakes**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Mail::fake();
Mail::to($user)->send(new InvoiceMail($invoice));

Mail::assertSent(InvoiceMail::class, fn (InvoiceMail $mail) =>
    $mail->hasTo($user->email)
);
// Output: Mailable intent/recipient được assert; transport thật không được gọi.
```

**Bản chất.** Mail fake chặn transport và giữ Mailable cho assertion. Nó không kiểm tra rendered MIME cuối, SMTP/API provider, headers thực tế hoặc inbox delivery.

**Khi dùng.** Dùng để assert recipient, subject, attachment và send/queue intent.

> [!WARNING]
> Queue fake và mail fake có thể cùng xuất hiện nhưng đo boundary khác nhau. Tách test dispatch, render và provider sandbox; không gọi fake pass là delivery success.

## Khi dùng

Dùng để assert recipient, subject, attachment và send/queue intent.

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
