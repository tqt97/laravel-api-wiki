---
id: catalog-05-runtime-operations-configuration-logging-and-diagnostics-config-set
title: Config::set(...)
summary: "Tra cứu Config::set(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/configuration-logging-and-diagnostics.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, config-set]
related: [catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-withcontext, catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-sharecontext, catalog-05-runtime-operations-configuration-logging-and-diagnostics-withexceptions]
updated: 2026-12-02
---
# Config::set(...)

## Bản chất

`Config::set(...)` là API được tách riêng từ bài **Configuration, Logging và chẩn đoán**. Context nguồn: **Health route: liveness và readiness / Chọn nhanh**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$previous = config('services.billing.timeout');
Config::set('services.billing.timeout', 1);
$timeout = config('services.billing.timeout');
Config::set('services.billing.timeout', $previous);

// Output: repository config đổi trong process hiện tại rồi được khôi phục thủ công.
```

**Bản chất.** `Config::set()` mutate config repository trong memory; nó không ghi `.env`, không sửa config cache artifact và không lan sang process khác. Trong worker sống lâu, mutation tồn tại cho tới khi được reset hoặc worker bị recycle.

**Khi dùng.** Dùng trong test, bootstrap có kiểm soát hoặc một scope runtime thật sự cần override. Với application code, đọc bằng `config()` và đưa environment vào config file; không set theo user/tenant trong singleton dùng chung.

> [!WARNING]
> Khi kiểm tra, request/job sau không nhìn thấy override của scope trước và config cache trên disk không đổi. Nếu test thay config mà không restore, các test sau có thể pass/fail phụ thuộc thứ tự chạy.

## Khi dùng

Dùng trong test, bootstrap có kiểm soát hoặc một scope runtime thật sự cần override. Với application code, đọc bằng `config()` và đưa environment vào config file; không set theo user/tenant trong singleton dùng chung.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Log::withContext(...)](./catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-withcontext)
- [Log::shareContext(...)](./catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-sharecontext)
- [withExceptions(...)](./catalog-05-runtime-operations-configuration-logging-and-diagnostics-withexceptions)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/configuration-logging-and-diagnostics.md`.
- Bài nguồn: **Configuration, Logging và chẩn đoán**; context: **Health route: liveness và readiness / Chọn nhanh**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
