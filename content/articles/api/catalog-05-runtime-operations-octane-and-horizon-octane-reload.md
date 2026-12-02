---
id: catalog-05-runtime-operations-octane-and-horizon-octane-reload
title: octane:reload
summary: "Tra cứu octane:reload: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/octane-and-horizon.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, octane-reload]
related: [catalog-05-runtime-operations-octane-and-horizon-octane-concurrently, catalog-05-runtime-operations-octane-and-horizon-scoped, catalog-05-runtime-operations-octane-and-horizon-horizon-terminate]
updated: 2026-12-02
---
# octane:reload

## Bản chất

`octane:reload` là API được tách riêng từ bài **Octane và Horizon: worker sống lâu, queue supervision**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```bash
php artisan octane:start --workers=4 --max-requests=500
php artisan octane:reload
php artisan octane:stop
# Output: worker pool được start/reload/stop theo process lifecycle; code mới chỉ có hiệu lực sau reload/restart.
```

**Bản chất.** `octane:start` tạo long-lived application workers; `reload` yêu cầu worker nạp release mới theo runtime/process manager; `stop` dừng server. Đây là process control, không phải health check hay graceful business drain tự động.

**Khi dùng.** Dùng trong deploy/runbook có process manager, readiness gate và rollback rõ. Chọn `--max-requests` để giới hạn tác động memory leak, không dùng nó để che state leak.

> [!WARNING]
> Khi kiểm tra, sau reload không còn worker phục vụ code release cũ và request đang chạy có policy drain rõ; phải kiểm tra signal/timeout của process manager, nếu không deploy có thể tạo downtime hoặc request bị cắt.

## Khi dùng

Dùng trong deploy/runbook có process manager, readiness gate và rollback rõ. Chọn `--max-requests` để giới hạn tác động memory leak, không dùng nó để che state leak.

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
