---
id: catalog-05-runtime-operations-octane-and-horizon-maxprocesses
title: maxProcesses
summary: "Tra cứu maxProcesses: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/octane-and-horizon.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, maxprocesses]
related: [catalog-05-runtime-operations-octane-and-horizon-octane-concurrently, catalog-05-runtime-operations-octane-and-horizon-scoped, catalog-05-runtime-operations-octane-and-horizon-horizon-terminate]
updated: 2026-12-02
---
# maxProcesses

## Bản chất

`maxProcesses` là API được tách riêng từ bài **Octane và Horizon: worker sống lâu, queue supervision**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
// config/horizon.php
'supervisor-critical' => [
    'connection' => 'redis',
    'queue' => ['payments', 'webhooks'],
    'balance' => 'auto',
    'minProcesses' => 2,
    'maxProcesses' => 12,
],
// Output: Horizon điều chỉnh worker trong [minProcesses, maxProcesses] theo queue load.
```

**Bản chất.** `balance` quyết định cách Horizon phân bổ process giữa queue; `minProcesses`/`maxProcesses` đặt capacity floor/ceiling. Chúng điều phối worker, không tăng durability, không sửa job idempotency và không bỏ qua DB/provider quota.

**Khi dùng.** Dùng `auto` cho queue có tải biến động sau khi đo wait time, runtime và memory/worker. Dùng queue/supervisor tách biệt cho workload có SLO khác nhau thay vì chỉ tăng `maxProcesses`.

> [!WARNING]
> Khi kiểm tra, queue wait giảm mà DB connections, downstream rate limit và memory vẫn trong budget; scale quá nhanh có thể tạo thundering herd hoặc làm provider/DB quá tải.

## Khi dùng

Dùng `auto` cho queue có tải biến động sau khi đo wait time, runtime và memory/worker. Dùng queue/supervisor tách biệt cho workload có SLO khác nhau thay vì chỉ tăng `maxProcesses`.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Octane::concurrently](./catalog-05-runtime-operations-octane-and-horizon-octane-concurrently)
- [scoped](./catalog-05-runtime-operations-octane-and-horizon-scoped)
- [horizon:terminate](./catalog-05-runtime-operations-octane-and-horizon-horizon-terminate)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/octane-and-horizon.md`.
- Bài nguồn: **Octane và Horizon: worker sống lâu, queue supervision**; context: **Mục lục / Bảng tổng quan API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
