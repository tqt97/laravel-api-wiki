---
id: catalog-06-first-party-packages-pulse-and-telescope-telescope-tag
title: Telescope::tag()
summary: "Tra cứu Telescope::tag(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/pulse-and-telescope.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, telescope-tag]
related: [catalog-06-first-party-packages-pulse-and-telescope-config-pulse-php, catalog-06-first-party-packages-pulse-and-telescope-telescope-filter, catalog-06-first-party-packages-pulse-and-telescope-filterbatch]
updated: 2026-12-02
---
# Telescope::tag()

## Bản chất

`Telescope::tag()` là API được tách riêng từ bài **Pulse và Telescope: observability, sampling và an toàn dữ liệu**. Context nguồn: **Telescope: filter từng entry và cả batch / Dữ liệu, access và retention**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$tags = Telescope::tag(function (IncomingEntry $entry): array {
    $tenantId = $entry->content['tenant_id'] ?? 'unknown';

    return ['tenant:'.$tenantId];
});

// Output: entry có tag ổn định để filter; không đưa raw token/PII vào tag.
```

**Bản chất.** `Telescope::tag()` gắn metadata truy vấn được vào entry. Tag giúp điều tra nhưng không phải access-control filter và không thay redaction trước storage.

**Khi dùng.** Dùng tag có cardinality vừa phải như tenant/request/job class. Tránh tag theo UUID/user input không giới hạn vì làm storage/index phình to.

> [!NOTE]
> Khi kiểm tra, tag có cardinality bounded và không chứa token/PII; tag chỉ hỗ trợ query, không thay redaction hoặc authorization.

- Dashboard access và telemetry data access là hai policy riêng: bảo vệ route, database backup/export và operator role.
- Dùng `Telescope::tag()` cho traceable business IDs không nhạy cảm; tag không phải partition/authorization boundary và có thể làm lộ ID nếu dashboard share rộng.
- Tắt watcher không cần thiết; dùng filter cho noisy event và prune Telescope data theo retention đã định. Rà scheduled prune command cùng backup policy.
- Redact ở nguồn trước khi ghi, tránh PII/secrets trong exception message, SQL comments, log context và custom Pulse entries.
- Tách Pulse DB/Redis ingest khỏi workload app khi cần; theo dõi queue/process `pulse:work`, database growth và Redis memory.
- Giữ một số incident signal có fidelity cao; sampling chỉ cho các metrics phù hợp, còn synthetic checks/error counters/SLO nên nằm ở hệ thống alerting đúng mục tiêu.

## Khi dùng

Dùng tag có cardinality vừa phải như tenant/request/job class. Tránh tag theo UUID/user input không giới hạn vì làm storage/index phình to.

## Khi không dùng

- Redact ở nguồn trước khi ghi, tránh PII/secrets trong exception message, SQL comments, log context và custom Pulse entries.

## API liên quan

- [config/pulse.php](./catalog-06-first-party-packages-pulse-and-telescope-config-pulse-php)
- [Telescope::filter()](./catalog-06-first-party-packages-pulse-and-telescope-telescope-filter)
- [filterBatch()](./catalog-06-first-party-packages-pulse-and-telescope-filterbatch)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/pulse-and-telescope.md`.
- Bài nguồn: **Pulse và Telescope: observability, sampling và an toàn dữ liệu**; context: **Telescope: filter từng entry và cả batch / Dữ liệu, access và retention**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
