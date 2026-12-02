---
id: catalog-10-testing-developer-tools-testing-http-database-fakes-assertdatabasehas
title: assertDatabaseHas()
summary: "Tra cứu assertDatabaseHas(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Testing & Tools
language: PHP
source: Laravel Framework 13.x / api-catalog/10-testing-developer-tools/testing-http-database-fakes.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, testing-developer-tools, assertdatabasehas]
related: [catalog-10-testing-developer-tools-testing-http-database-fakes-assertcreated, catalog-10-testing-developer-tools-testing-http-database-fakes-assertjsonpath, catalog-10-testing-developer-tools-testing-http-database-fakes-http-fake]
updated: 2026-12-02
---
# assertDatabaseHas()

## Bản chất

`assertDatabaseHas()` là API được tách riêng từ bài **HTTP, database và fakes**. Context nguồn: **Bảng tổng quan API / HTTP và database assertions**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$this->assertDatabaseHas('orders', [
    'id' => $response->json('data.id'),
    'status' => 'pending',
]);
// Output: database connection/table có ít nhất một row khớp điều kiện tại thời điểm assertion.
```

**Bản chất.** Assertion query database test để tìm row match. Nó không chứng minh provider ngoài DB, replica visibility, unique invariant toàn bảng hoặc transaction đã commit theo production topology.

**Khi dùng.** Dùng cho persistence invariant sau feature action, cùng `assertDatabaseMissing`/count khi cần.

> [!IMPORTANT]
> Chọn đúng connection, table và transaction scope. Nếu code dùng after-commit hoặc read replica, test phải mô phỏng boundary đó thay vì coi test DB mặc định là production proof.

## Khi dùng

Dùng cho persistence invariant sau feature action, cùng `assertDatabaseMissing`/count khi cần.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [assertCreated()](./catalog-10-testing-developer-tools-testing-http-database-fakes-assertcreated)
- [assertJsonPath()](./catalog-10-testing-developer-tools-testing-http-database-fakes-assertjsonpath)
- [Http::fake()](./catalog-10-testing-developer-tools-testing-http-database-fakes-http-fake)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/10-testing-developer-tools/testing-http-database-fakes.md`.
- Bài nguồn: **HTTP, database và fakes**; context: **Bảng tổng quan API / HTTP và database assertions**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
