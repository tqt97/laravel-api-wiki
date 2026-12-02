---
id: catalog-14-local-development-tooling-dusk-and-browser-contracts-visit
title: visit()
summary: "Tra cứu visit(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Local Tooling
language: PHP
source: Laravel Framework 13.x / api-catalog/14-local-development-tooling/dusk-and-browser-contracts.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, local-development-tooling, visit]
related: [catalog-14-local-development-tooling-dusk-and-browser-contracts-assertsee, catalog-14-local-development-tooling-dusk-and-browser-contracts-waitfor, catalog-14-local-development-tooling-dusk-and-browser-contracts-waituntilmissing]
updated: 2026-12-02
---
# visit()

## Bản chất

`visit()` là API được tách riêng từ bài **Laravel Dusk và browser contracts**. Context nguồn: **Bảng tổng quan API / Navigation và visible state**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$browser->visit('/orders');
// Output: browser session điều hướng tới route; cookie/session/redirect được xử lý theo driver.
```

**Bản chất.** `visit()` hoàn tất navigation tới URL nhưng không chờ async UI render, queue, DB commit hoặc hydration sau navigation.

**Khi dùng.** Dùng để mở điểm bắt đầu journey bằng URL tương đối và fixture session riêng.

> [!WARNING]
> Test `visit()` không được chứa credential production. Sau navigation, chờ condition UI cụ thể; không dùng `pause()` cố định để che race.

## Khi dùng

Dùng để mở điểm bắt đầu journey bằng URL tương đối và fixture session riêng.

## Khi không dùng

Sau navigation, chờ condition UI cụ thể; không dùng `pause()` cố định để che race.

## API liên quan

- [assertSee()](./catalog-14-local-development-tooling-dusk-and-browser-contracts-assertsee)
- [waitFor()](./catalog-14-local-development-tooling-dusk-and-browser-contracts-waitfor)
- [waitUntilMissing()](./catalog-14-local-development-tooling-dusk-and-browser-contracts-waituntilmissing)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/14-local-development-tooling/dusk-and-browser-contracts.md`.
- Bài nguồn: **Laravel Dusk và browser contracts**; context: **Bảng tổng quan API / Navigation và visible state**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
