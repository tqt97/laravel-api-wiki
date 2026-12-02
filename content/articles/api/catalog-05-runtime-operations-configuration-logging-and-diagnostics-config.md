---
id: catalog-05-runtime-operations-configuration-logging-and-diagnostics-config
title: config()
summary: "Tra cứu config(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/configuration-logging-and-diagnostics.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, config]
related: [catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-withcontext, catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-sharecontext, catalog-05-runtime-operations-configuration-logging-and-diagnostics-withexceptions]
updated: 2026-12-02
---
# config()

## Bản chất

`config()` là API được tách riêng từ bài **Configuration, Logging và chẩn đoán**. Context nguồn: **Health route: liveness và readiness / Chọn nhanh**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$timeout = config('services.billing.timeout', 3);

// Output: đọc application config đã cache/merge, ổn định trong process hiện tại.
```

**Bản chất.** `config()` đọc config repository theo dot path; đây là abstraction runtime nên tương thích với `config:cache`. `Config::set()` chỉ mutate process hiện tại và không tự persist file.

**Khi dùng.** Dùng `config()` trong application code. Chỉ dùng `Config::set()` trong test/controlled bootstrap và reset state khi worker/test process sống lâu.

> [!NOTE]
> Khi kiểm tra, `config()` đọc được giá trị đã cache còn `Config::set()` chỉ đổi repository trong process; worker lâu sống phải reset override sau test/request scope.

- Config tĩnh theo môi trường: `env()` trong config, application đọc bằng `config()`.
- Cần tìm một request qua nhiều log: correlation ID allowlisted, propagation có kiểm soát.
- Điều tra query: lưu fingerprint, connection, duration; chỉ bật sampling/verbosity phù hợp.
- Cần audit không thể sửa/xóa: dùng audit store có integrity/retention riêng, không coi application log là audit ledger.

## Khi dùng

Dùng `config()` trong application code. Chỉ dùng `Config::set()` trong test/controlled bootstrap và reset state khi worker/test process sống lâu.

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
