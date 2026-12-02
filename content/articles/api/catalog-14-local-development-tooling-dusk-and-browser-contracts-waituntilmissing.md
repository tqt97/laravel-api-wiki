---
id: catalog-14-local-development-tooling-dusk-and-browser-contracts-waituntilmissing
title: waitUntilMissing()
summary: "Tra cứu waitUntilMissing(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Local Tooling
language: PHP
source: Laravel Framework 13.x / api-catalog/14-local-development-tooling/dusk-and-browser-contracts.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, local-development-tooling, waituntilmissing]
related: [catalog-14-local-development-tooling-dusk-and-browser-contracts-visit, catalog-14-local-development-tooling-dusk-and-browser-contracts-assertsee, catalog-14-local-development-tooling-dusk-and-browser-contracts-waitfor]
updated: 2026-12-02
---
# waitUntilMissing()

## Bản chất

`waitUntilMissing()` là API được tách riêng từ bài **Laravel Dusk và browser contracts**. Context nguồn: **Navigation và visible state / Synchronization và evidence**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$browser->waitUntilMissing('@loading', 5)
    ->assertSee('Orders ready');
// Output: loading biến mất và state cuối có text success; spinner biến mất một mình chưa đủ.
```

**Bản chất.** API chờ selector biến mất. Đây là UI state, không phải acknowledgement backend success.

**Khi dùng.** Dùng khi loading overlay thực sự là một phần journey, luôn kết hợp assertion state cuối hoặc error state.

> [!WARNING]
> App có thể hide spinner khi request fail. Test `waitUntilMissing()` không kèm success/error tiêu chí kiểm chứng có thể pass giả.

## Khi dùng

Dùng khi loading overlay thực sự là một phần journey, luôn kết hợp assertion state cuối hoặc error state.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [visit()](./catalog-14-local-development-tooling-dusk-and-browser-contracts-visit)
- [assertSee()](./catalog-14-local-development-tooling-dusk-and-browser-contracts-assertsee)
- [waitFor()](./catalog-14-local-development-tooling-dusk-and-browser-contracts-waitfor)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/14-local-development-tooling/dusk-and-browser-contracts.md`.
- Bài nguồn: **Laravel Dusk và browser contracts**; context: **Navigation và visible state / Synchronization và evidence**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
