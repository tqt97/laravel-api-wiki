---
id: catalog-06-first-party-packages-pulse-and-telescope-filterbatch
title: filterBatch()
summary: "Tra cứu filterBatch(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/pulse-and-telescope.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, filterbatch]
related: [catalog-06-first-party-packages-pulse-and-telescope-config-pulse-php, catalog-06-first-party-packages-pulse-and-telescope-telescope-filter, catalog-06-first-party-packages-pulse-and-telescope-telescope-tag]
updated: 2026-12-02
---
# filterBatch()

## Bản chất

`filterBatch()` là API được tách riêng từ bài **Pulse và Telescope: observability, sampling và an toàn dữ liệu**. Context nguồn: **Dashboard phải có authorization rõ / Telescope: filter từng entry và cả batch**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Telescope::filterBatch(function (Collection $entries): bool {
    return app()->environment('local')
        || $entries->contains(fn (IncomingEntry $entry): bool =>
            $entry->isReportableException()
            || $entry->isFailedJob()
            || $entry->isSlowQuery()
            || $entry->hasMonitoredTag()
        );
});
// Output: cả batch được giữ nếu có signal cần điều tra; health-check batch không có signal bị loại.
```

**Bản chất.** `filterBatch()` quyết định giữ/bỏ cả batch entry của một request/command. Nó khác `Telescope::filter()` ở lifecycle batch và có thể loại nhiều entry cùng lúc.

**Khi dùng.** Dùng khi muốn quyết định theo aggregate request/command, chẳng hạn bỏ health check noise; không dùng để thay quyền truy cập dashboard hoặc redaction.

> [!NOTE]
> Khi kiểm tra, cả batch của request/command bị loại cùng nhau; không dùng để che riêng một entry nhạy cảm mà quên batch metadata.

Telescope mặc định cho phép dashboard trong local; production cần bảo vệ `viewTelescope` Gate và giới hạn watcher/filter. `Telescope::filter()` lọc entry riêng lẻ; `filterBatch()` loại cả nhóm entry của một request/command. Filter tốt để giảm volume, nhưng không thay redaction: dữ liệu nhạy cảm không nên được capture rồi hy vọng filter luôn chạy đúng.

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
// Output: filter từng entry trước storage; dữ liệu nhạy cảm vẫn phải được redact trước khi watcher capture.
```

Gọi `hideSensitiveRequestDetails()` trong Telescope service provider và rà watcher cho Authorization/cookie, password/reset token, webhook payload, SQL bindings, mail body, notification và job payload. Không bật `DumpWatcher` hoặc capture mọi request trên production nếu không có retention/access/redaction policy phù hợp.

## Khi dùng

Dùng khi muốn quyết định theo aggregate request/command, chẳng hạn bỏ health check noise; không dùng để thay quyền truy cập dashboard hoặc redaction.

## Khi không dùng

> [!NOTE] > Khi kiểm tra, cả batch của request/command bị loại cùng nhau; không dùng để che riêng một entry nhạy cảm mà quên batch metadata. Filter tốt để giảm volume, nhưng không thay redaction: dữ liệu nhạy cảm không nên được capture rồi hy vọng filter luôn chạy đúng.

## API liên quan

- [config/pulse.php](./catalog-06-first-party-packages-pulse-and-telescope-config-pulse-php)
- [Telescope::filter()](./catalog-06-first-party-packages-pulse-and-telescope-telescope-filter)
- [Telescope::tag()](./catalog-06-first-party-packages-pulse-and-telescope-telescope-tag)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/pulse-and-telescope.md`.
- Bài nguồn: **Pulse và Telescope: observability, sampling và an toàn dữ liệu**; context: **Dashboard phải có authorization rõ / Telescope: filter từng entry và cả batch**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
