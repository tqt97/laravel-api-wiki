---
id: catalog-06-first-party-packages-pulse-and-telescope-telescope-filter
title: Telescope::filter()
summary: "Tra cứu Telescope::filter(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/pulse-and-telescope.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, telescope-filter]
related: [catalog-06-first-party-packages-pulse-and-telescope-config-pulse-php, catalog-06-first-party-packages-pulse-and-telescope-filterbatch, catalog-06-first-party-packages-pulse-and-telescope-telescope-tag]
updated: 2026-12-02
---
# Telescope::filter()

## Bản chất

`Telescope::filter()` là API được tách riêng từ bài **Pulse và Telescope: observability, sampling và an toàn dữ liệu**. Context nguồn: **Dashboard phải có authorization rõ / Telescope: filter từng entry và cả batch**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Telescope::filter(function (IncomingEntry $entry): bool {
    if (app()->environment('local')) {
        return true;
    }

    return $entry->isReportableException()
        || $entry->isFailedJob()
        || $entry->isSlowQuery()
        || $entry->hasMonitoredTag();
});
// Output: local giữ toàn bộ entry; production chỉ giữ exception, failed job, slow query và monitored tag trước storage.
```

**Bản chất.** `Telescope::filter()` quyết định giữ/bỏ từng `IncomingEntry` trước storage. Nó không phải dashboard authorization và không thay redaction ở watcher/input boundary.

**Khi dùng.** Dùng để giảm entry không có giá trị điều tra trong môi trường production; giữ exception/failed job và signal security theo policy riêng.

> [!NOTE]
> Khi kiểm tra, entry không reportable bị loại trước storage còn exception/failed job cần điều tra vẫn được giữ; filter không phải access control.

## Khi dùng

Dùng để giảm entry không có giá trị điều tra trong môi trường production; giữ exception/failed job và signal security theo policy riêng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [config/pulse.php](./catalog-06-first-party-packages-pulse-and-telescope-config-pulse-php)
- [filterBatch()](./catalog-06-first-party-packages-pulse-and-telescope-filterbatch)
- [Telescope::tag()](./catalog-06-first-party-packages-pulse-and-telescope-telescope-tag)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/pulse-and-telescope.md`.
- Bài nguồn: **Pulse và Telescope: observability, sampling và an toàn dữ liệu**; context: **Dashboard phải có authorization rõ / Telescope: filter từng entry và cả batch**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
