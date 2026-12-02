---
id: catalog-05-runtime-operations-octane-and-horizon-horizon-auth
title: Horizon::auth(...)
summary: "Tra cứu Horizon::auth(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/octane-and-horizon.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, horizon-auth]
related: [catalog-05-runtime-operations-octane-and-horizon-octane-concurrently, catalog-05-runtime-operations-octane-and-horizon-scoped, catalog-05-runtime-operations-octane-and-horizon-horizon-terminate]
updated: 2026-12-02
---
# Horizon::auth(...)

## Bản chất

`Horizon::auth(...)` là API được tách riêng từ bài **Octane và Horizon: worker sống lâu, queue supervision**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Horizon::auth(fn ($request) =>
    $request->user()?->can('viewHorizon') === true
);
// Output: chỉ request thỏa authorization policy mới được mở dashboard Horizon.
```

**Bản chất.** Gate/auth callback quyết định quyền vào dashboard Horizon. Dashboard chứa queue names, job metadata, failure details và operational signals; nó không thay middleware/authentication của ứng dụng.

**Khi dùng.** Dùng policy/permission theo role hoặc environment, audit access và đặt dashboard sau network boundary phù hợp. Không kiểm tra bằng email/IP string cố định nếu quyền có thể thay đổi.

> [!WARNING]
> Khi kiểm tra, user không có permission nhận 403/redirect đúng contract và không đọc được metadata; test cả local/non-local config, vì mở dashboard public có thể làm lộ PII, queue topology hoặc exception payload.

## Khi dùng

Dùng policy/permission theo role hoặc environment, audit access và đặt dashboard sau network boundary phù hợp. Không kiểm tra bằng email/IP string cố định nếu quyền có thể thay đổi.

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
