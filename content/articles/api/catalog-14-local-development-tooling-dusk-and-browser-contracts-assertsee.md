---
id: catalog-14-local-development-tooling-dusk-and-browser-contracts-assertsee
title: assertSee()
summary: "Tra cứu assertSee(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Local Tooling
language: PHP
source: Laravel Framework 13.x / api-catalog/14-local-development-tooling/dusk-and-browser-contracts.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, local-development-tooling, assertsee]
related: [catalog-14-local-development-tooling-dusk-and-browser-contracts-visit, catalog-14-local-development-tooling-dusk-and-browser-contracts-waitfor, catalog-14-local-development-tooling-dusk-and-browser-contracts-waituntilmissing]
updated: 2026-12-02
---
# assertSee()

## Bản chất

`assertSee()` là API được tách riêng từ bài **Laravel Dusk và browser contracts**. Context nguồn: **Bảng tổng quan API / Navigation và visible state**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$browser->assertSee('Orders');
// Output: assertion pass khi text xuất hiện trong DOM/visible browser state mà Dusk đọc được.
```

**Bản chất.** `assertSee()` kiểm tra text user-visible, không kiểm tra hidden source, policy hoặc API response.

**Khi dùng.** Dùng để assert label/state cuối journey sau khi đã synchronize. Dùng feature test cho branch authorization/server contract.

> [!NOTE]
> Test negative case user không quyền và empty state riêng. Text xuất hiện không chứng minh data đúng tenant hoặc mutation đã commit.

## Khi dùng

Dùng để assert label/state cuối journey sau khi đã synchronize. Dùng feature test cho branch authorization/server contract.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [visit()](./catalog-14-local-development-tooling-dusk-and-browser-contracts-visit)
- [waitFor()](./catalog-14-local-development-tooling-dusk-and-browser-contracts-waitfor)
- [waitUntilMissing()](./catalog-14-local-development-tooling-dusk-and-browser-contracts-waituntilmissing)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/14-local-development-tooling/dusk-and-browser-contracts.md`.
- Bài nguồn: **Laravel Dusk và browser contracts**; context: **Bảng tổng quan API / Navigation và visible state**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
