---
id: catalog-05-runtime-operations-octane-and-horizon-scoped
title: scoped
summary: "Tra cứu scoped: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/octane-and-horizon.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, scoped]
related: [catalog-05-runtime-operations-octane-and-horizon-octane-concurrently, catalog-05-runtime-operations-octane-and-horizon-horizon-terminate, catalog-05-runtime-operations-octane-and-horizon-octane-start]
updated: 2026-12-02
---
# scoped

## Bản chất

`scoped` là API được tách riêng từ bài **Octane và Horizon: worker sống lâu, queue supervision**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$this->app->scoped(CurrentTenant::class, fn () => new CurrentTenant);
// Output: CurrentTenant instance bị flush theo request/job lifecycle, không dùng chung state actor.
```

**Bản chất.** Scoped binding được reset theo lifecycle request/job; dùng thay singleton cho state phụ thuộc actor.

**Khi dùng.** Dùng cho dependency có state gắn với request/job/tenant trong long-lived worker. Không dùng singleton cho state này và không giữ reference từ lifecycle cũ.

> [!IMPORTANT]
> Khi kiểm tra, request/job kế tiếp nhận instance mới và state tenant cũ không còn; integration test phải chạy nhiều lifecycle trên cùng worker.

## Khi dùng

Dùng cho dependency có state gắn với request/job/tenant trong long-lived worker. Không dùng singleton cho state này và không giữ reference từ lifecycle cũ.

## Khi không dùng

```php $this->app->scoped(CurrentTenant::class, fn () => new CurrentTenant); // Output: CurrentTenant instance bị flush theo request/job lifecycle, không dùng chung state actor.

## API liên quan

- [Octane::concurrently](./catalog-05-runtime-operations-octane-and-horizon-octane-concurrently)
- [horizon:terminate](./catalog-05-runtime-operations-octane-and-horizon-horizon-terminate)
- [octane:start](./catalog-05-runtime-operations-octane-and-horizon-octane-start)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/octane-and-horizon.md`.
- Bài nguồn: **Octane và Horizon: worker sống lâu, queue supervision**; context: **Mục lục / Bảng tổng quan API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
