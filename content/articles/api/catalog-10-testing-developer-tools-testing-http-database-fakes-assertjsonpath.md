---
id: catalog-10-testing-developer-tools-testing-http-database-fakes-assertjsonpath
title: assertJsonPath()
summary: "Tra cứu assertJsonPath(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Testing & Tools
language: PHP
source: Laravel Framework 13.x / api-catalog/10-testing-developer-tools/testing-http-database-fakes.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, testing-developer-tools, assertjsonpath]
related: [catalog-10-testing-developer-tools-testing-http-database-fakes-assertcreated, catalog-10-testing-developer-tools-testing-http-database-fakes-assertdatabasehas, catalog-10-testing-developer-tools-testing-http-database-fakes-http-fake]
updated: 2026-12-02
---
# assertJsonPath()

## Bản chất

`assertJsonPath()` là API được tách riêng từ bài **HTTP, database và fakes**. Context nguồn: **Bảng tổng quan API / HTTP và database assertions**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response->assertJsonPath('data.status', 'pending');
$response->assertJsonPath('data.id', fn ($id) => is_int($id));
// Output: các value tại JSON path thỏa expected value/predicate.
```

**Bản chất.** `assertJsonPath()` kiểm tra value tại path trong JSON response, không phải toàn bộ schema và không kiểm tra database.

**Khi dùng.** Dùng để assert field quan trọng, status transition hoặc type/format tại API boundary.

> [!WARNING]
> Path thiếu và path có null phải được test riêng. Kết hợp `assertJsonStructure()`/schema contract nếu field bắt buộc; kết hợp DB assertion nếu cần persistence proof.

## Khi dùng

Dùng để assert field quan trọng, status transition hoặc type/format tại API boundary.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [assertCreated()](./catalog-10-testing-developer-tools-testing-http-database-fakes-assertcreated)
- [assertDatabaseHas()](./catalog-10-testing-developer-tools-testing-http-database-fakes-assertdatabasehas)
- [Http::fake()](./catalog-10-testing-developer-tools-testing-http-database-fakes-http-fake)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/10-testing-developer-tools/testing-http-database-fakes.md`.
- Bài nguồn: **HTTP, database và fakes**; context: **Bảng tổng quan API / HTTP và database assertions**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
