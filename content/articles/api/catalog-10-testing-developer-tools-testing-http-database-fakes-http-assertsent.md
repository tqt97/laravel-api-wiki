---
id: catalog-10-testing-developer-tools-testing-http-database-fakes-http-assertsent
title: Http::assertSent()
summary: "Tra cứu Http::assertSent(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Testing & Tools
language: PHP
source: Laravel Framework 13.x / api-catalog/10-testing-developer-tools/testing-http-database-fakes.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, testing-developer-tools, http-assertsent]
related: [catalog-10-testing-developer-tools-testing-http-database-fakes-assertcreated, catalog-10-testing-developer-tools-testing-http-database-fakes-assertjsonpath, catalog-10-testing-developer-tools-testing-http-database-fakes-assertdatabasehas]
updated: 2026-12-02
---
# Http::assertSent()

## Bản chất

`Http::assertSent()` là API được tách riêng từ bài **HTTP, database và fakes**. Context nguồn: **HTTP và database assertions / Outbound và async fakes**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Http::fake([
    'api.payment.test/*' => Http::response(['id' => 'ch_123'], 201),
]);

$response = Http::post('https://api.payment.test/charges', ['amount' => 1200]);
Http::assertSent(fn (Request $request) =>
    $request->url() === 'https://api.payment.test/charges'
    && $request['amount'] === 1200
);
// Output: không có network thật; fake response và outbound request intent được assert.
```

**Bản chất.** `Http::fake()` intercept outbound HTTP; `assertSent()` kiểm tra request app định gửi. Không API nào trong fake kiểm tra DNS, TLS, proxy, timeout hoặc provider response thật.

**Khi dùng.** Dùng để test URL/method/header/body, response mapping và retry sequence định trước.

> [!WARNING]
> Fake có thể khớp URL pattern quá rộng hoặc bỏ sót request ngoài pattern. Thêm test timeout/5xx và provider sandbox khi client contract phụ thuộc network thật.

## Khi dùng

Dùng để test URL/method/header/body, response mapping và retry sequence định trước.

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
