---
id: catalog-14-local-development-tooling-dusk-and-browser-contracts-waitfor
title: waitFor()
summary: "Tra cứu waitFor(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Local Tooling
language: PHP
source: Laravel Framework 13.x / api-catalog/14-local-development-tooling/dusk-and-browser-contracts.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, local-development-tooling, waitfor]
related: [catalog-14-local-development-tooling-dusk-and-browser-contracts-visit, catalog-14-local-development-tooling-dusk-and-browser-contracts-assertsee, catalog-14-local-development-tooling-dusk-and-browser-contracts-waituntilmissing]
updated: 2026-12-02
---
# waitFor()

## Bản chất

`waitFor()` là API được tách riêng từ bài **Laravel Dusk và browser contracts**. Context nguồn: **Navigation và visible state / Synchronization và evidence**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$browser->waitFor('@orders-updated', 5);
// Output: test tiếp tục khi selector xuất hiện; timeout sau 5 giây nếu condition không đạt.
```

**Bản chất.** `waitFor()` đồng bộ theo selector/condition với timeout. Nó chỉ chứng minh condition đó xuất hiện, không tự chứng minh queue/DB/provider hoàn tất.

**Khi dùng.** Dùng với selector ổn định phản ánh state UI có ý nghĩa; timeout phải dựa trên latency budget CI.

> [!IMPORTANT]
> Khi timeout, thu screenshot/console/network để phân biệt app failure với browser/asset drift. Không kéo timeout vô hạn để làm test “ổn định”.

## Khi dùng

Dùng với selector ổn định phản ánh state UI có ý nghĩa; timeout phải dựa trên latency budget CI.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [visit()](./catalog-14-local-development-tooling-dusk-and-browser-contracts-visit)
- [assertSee()](./catalog-14-local-development-tooling-dusk-and-browser-contracts-assertsee)
- [waitUntilMissing()](./catalog-14-local-development-tooling-dusk-and-browser-contracts-waituntilmissing)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/14-local-development-tooling/dusk-and-browser-contracts.md`.
- Bài nguồn: **Laravel Dusk và browser contracts**; context: **Navigation và visible state / Synchronization và evidence**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
