---
id: catalog-14-local-development-tooling-dusk-and-browser-contracts-screenshot
title: screenshot()
summary: "Tra cứu screenshot(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Local Tooling
language: PHP
source: Laravel Framework 13.x / api-catalog/14-local-development-tooling/dusk-and-browser-contracts.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, local-development-tooling, screenshot]
related: [catalog-14-local-development-tooling-dusk-and-browser-contracts-visit, catalog-14-local-development-tooling-dusk-and-browser-contracts-assertsee, catalog-14-local-development-tooling-dusk-and-browser-contracts-waitfor]
updated: 2026-12-02
---
# screenshot()

## Bản chất

`screenshot()` là API được tách riêng từ bài **Laravel Dusk và browser contracts**. Context nguồn: **Navigation và visible state / Synchronization và evidence**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$browser->screenshot('orders-after-refresh');
// Output: ảnh browser state được lưu làm artifact debug/evidence.
```

**Bản chất.** `screenshot()` tạo artifact quan sát; không phải assertion và không xác định root cause.

**Khi dùng.** Gọi sau khi synchronize state hoặc trong failure hook; tên artifact nên gắn với test/state.

> [!WARNING]
> Screenshot có thể chứa PII, token hoặc dữ liệu theo session. Thiết lập retention/access/redaction; không upload artifact nhạy cảm không kiểm soát.

## Khi dùng

Gọi sau khi synchronize state hoặc trong failure hook; tên artifact nên gắn với test/state.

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
