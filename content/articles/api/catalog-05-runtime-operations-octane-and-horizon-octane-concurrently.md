---
id: catalog-05-runtime-operations-octane-and-horizon-octane-concurrently
title: Octane::concurrently
summary: "Tra cứu Octane::concurrently: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/octane-and-horizon.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, octane-concurrently]
related: [catalog-05-runtime-operations-octane-and-horizon-scoped, catalog-05-runtime-operations-octane-and-horizon-horizon-terminate, catalog-05-runtime-operations-octane-and-horizon-octane-start]
updated: 2026-12-02
---
# Octane::concurrently

## Bản chất

`Octane::concurrently` là API được tách riêng từ bài **Octane và Horizon: worker sống lâu, queue supervision**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$results = Octane::concurrently([fn () => User::count(), fn () => Order::count()]);
// Output: kết quả được trả theo thứ tự closure; task chạy trên concurrency worker và không chia sẻ PDO/request object.
```

**Bản chất.** Chạy task đồng thời trên runtime hỗ trợ; không capture PDO, request hoặc mutable state không serialize được.

**Khi dùng.** Dùng cho các I/O độc lập có input nhỏ, serializable và có giới hạn downstream rõ. Không dùng cho ghi database cần transaction chung hoặc closure capture request/PDO/mutable singleton.

> [!IMPORTANT]
> Khi kiểm tra, kết quả giữ đúng thứ tự input nhưng completion time có thể khác; một task throw phải có policy fail-fast/aggregate rõ và không được biến concurrency thành exactly-once.

## Khi dùng

Dùng cho các I/O độc lập có input nhỏ, serializable và có giới hạn downstream rõ. Không dùng cho ghi database cần transaction chung hoặc closure capture request/PDO/mutable singleton.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [scoped](./catalog-05-runtime-operations-octane-and-horizon-scoped)
- [horizon:terminate](./catalog-05-runtime-operations-octane-and-horizon-horizon-terminate)
- [octane:start](./catalog-05-runtime-operations-octane-and-horizon-octane-start)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/octane-and-horizon.md`.
- Bài nguồn: **Octane và Horizon: worker sống lâu, queue supervision**; context: **Mục lục / Bảng tổng quan API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
