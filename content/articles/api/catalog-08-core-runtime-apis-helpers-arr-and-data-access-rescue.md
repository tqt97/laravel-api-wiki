---
id: catalog-08-core-runtime-apis-helpers-arr-and-data-access-rescue
title: rescue()
summary: "Tra cứu rescue(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, rescue]
related: [catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill]
updated: 2026-12-02
---
# rescue()

## Bản chất

`rescue()` là API được tách riêng từ bài **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**. Context nguồn: **Arr cho array shape / Presence và fallback**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$config = rescue(
    fn () => $remoteConfig->fetch(),
    ['mode' => 'safe'],
    report: fn (Throwable $e) => report($e),
);
// Output: config remote nếu thành công; fallback safe nếu callback throw và exception được report.
```

**Bản chất.** `rescue()` bắt exception, optionally report rồi trả fallback. Nó không retry, rollback side effect hay biến fallback thành authoritative data.

**Khi dùng.** Dùng cho degradation có chủ đích như remote config không bắt buộc; fallback phải có semantics rõ.

> [!WARNING]
> Không rescue write chính, payment hoặc authorization. Empty fallback có thể bị hiểu nhầm là “không có dữ liệu”; hãy trả degraded status rõ nếu cần.

## Khi dùng

Dùng cho degradation có chủ đích như remote config không bắt buộc; fallback phải có semantics rõ.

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
