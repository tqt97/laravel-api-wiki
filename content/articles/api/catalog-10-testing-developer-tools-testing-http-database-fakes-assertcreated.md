---
id: catalog-10-testing-developer-tools-testing-http-database-fakes-assertcreated
title: assertCreated()
summary: "Tra cứu assertCreated(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Testing & Tools
language: PHP
source: Laravel Framework 13.x / api-catalog/10-testing-developer-tools/testing-http-database-fakes.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, testing-developer-tools, assertcreated]
related: [catalog-10-testing-developer-tools-testing-http-database-fakes-assertjsonpath, catalog-10-testing-developer-tools-testing-http-database-fakes-assertdatabasehas, catalog-10-testing-developer-tools-testing-http-database-fakes-http-fake]
updated: 2026-12-02
---
# assertCreated()

## Bản chất

`assertCreated()` là API được tách riêng từ bài **HTTP, database và fakes**. Context nguồn: **Bảng tổng quan API / HTTP và database assertions**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = $this->actingAs($user)->postJson('/api/orders', $payload);
$response->assertCreated();
// Output: response status là HTTP 201; chưa kiểm tra body, DB hoặc queue.
```

**Bản chất.** `assertCreated()` là status assertion cho response 201. Nó diễn đạt create contract rõ hơn `assertStatus(200)`, nhưng chỉ quan sát HTTP response.

**Khi dùng.** Dùng cùng JSON shape, authorization và persistence tiêu chí kiểm chứng cho create endpoint.

> [!NOTE]
> Negative case phải kiểm tra 401/403/422 và đảm bảo không tạo row. Status 201 một mình có thể pass dù response thiếu ID hoặc DB rollback.

## Khi dùng

Dùng cùng JSON shape, authorization và persistence tiêu chí kiểm chứng cho create endpoint.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [assertJsonPath()](./catalog-10-testing-developer-tools-testing-http-database-fakes-assertjsonpath)
- [assertDatabaseHas()](./catalog-10-testing-developer-tools-testing-http-database-fakes-assertdatabasehas)
- [Http::fake()](./catalog-10-testing-developer-tools-testing-http-database-fakes-http-fake)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/10-testing-developer-tools/testing-http-database-fakes.md`.
- Bài nguồn: **HTTP, database và fakes**; context: **Bảng tổng quan API / HTTP và database assertions**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
