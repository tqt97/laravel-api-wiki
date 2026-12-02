---
id: catalog-08-core-runtime-apis-helpers-arr-and-data-access-lottery-odds
title: Lottery::odds()
summary: "Tra cứu Lottery::odds(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, lottery-odds]
related: [catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill]
updated: 2026-12-02
---
# Lottery::odds()

## Bản chất

`Lottery::odds()` là API được tách riêng từ bài **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**. Context nguồn: **Arr cho array shape / Presence và fallback**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Lottery::odds(1, 100)
    ->winner(fn () => reportSlowOperation($traceId))
    ->loser(fn () => null)
    ->choose();
// Output: một callback chạy theo xác suất 1/100; choose() trả kết quả callback.
```

**Bản chất.** `Lottery::odds()` là sampling control, không phải authorization, fairness guarantee hay allocation engine.

**Khi dùng.** Dùng cho telemetry/diagnostic để giảm chi phí log/trace.

> [!NOTE]
> Trong test, dùng `Lottery::fix()`, `alwaysWin()` hoặc `alwaysLose()` và assert callback winner/loser chạy đúng số lần. Production sampling không được làm security gate hoặc correctness condition.

## Khi dùng

Dùng cho telemetry/diagnostic để giảm chi phí log/trace.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [data_get()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get)
- [data_set()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set)
- [data_fill()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md`.
- Bài nguồn: **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**; context: **Arr cho array shape / Presence và fallback**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
