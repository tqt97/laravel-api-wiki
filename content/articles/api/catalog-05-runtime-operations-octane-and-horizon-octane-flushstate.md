---
id: catalog-05-runtime-operations-octane-and-horizon-octane-flushstate
title: Octane::flushState(...)
summary: "Tra cứu Octane::flushState(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/octane-and-horizon.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, octane-flushstate]
related: [catalog-05-runtime-operations-octane-and-horizon-octane-concurrently, catalog-05-runtime-operations-octane-and-horizon-scoped, catalog-05-runtime-operations-octane-and-horizon-horizon-terminate]
updated: 2026-12-02
---
# Octane::flushState(...)

## Bản chất

`Octane::flushState(...)` là API được tách riêng từ bài **Octane và Horizon: worker sống lâu, queue supervision**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Octane::tick('refresh-metrics', fn () => Metrics::refresh(), seconds: 10);
Octane::flushState([MetricsRegistry::class]);
// Output: tick chạy theo interval của worker; state class được đăng ký sẽ được flush giữa lifecycle theo Octane contract.
```

**Bản chất.** `tick()` đăng ký công việc lặp trong long-lived server; `flushState()` khai báo state cần reset giữa request/lifecycle. Đây là hook quản lý runtime, không thay thiết kế dependency scoped và không đảm bảo tick đã chạy đúng thời điểm.

**Khi dùng.** Dùng cho metric/cache state có ownership rõ và có thể reset an toàn. Ưu tiên `scoped` binding cho request state; không đăng ký tick để chạy payment, queue delivery hoặc mutation cần retry.

> [!NOTE]
> Khi kiểm tra, state sau request không chứa actor trước và tick không chồng lấn khi execution dài; kiểm tra restart/reload vì tick/state hook phụ thuộc runtime topology.

## Khi dùng

Dùng cho metric/cache state có ownership rõ và có thể reset an toàn. Ưu tiên `scoped` binding cho request state; không đăng ký tick để chạy payment, queue delivery hoặc mutation cần retry.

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
