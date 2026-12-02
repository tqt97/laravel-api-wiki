---
id: catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-process-run
title: Process::run()
summary: "Tra cứu Process::run(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Local Tooling
language: PHP
source: Laravel Framework 13.x / api-catalog/14-local-development-tooling/sail-pint-tinker-and-envoy.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, local-development-tooling, process-run]
related: [catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-vendor-bin-sail, catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-vendor-bin-pint-test, catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-php-artisan-tinker]
updated: 2026-12-02
---
# Process::run()

## Bản chất

`Process::run()` là API được tách riêng từ bài **Sail, Pint, Tinker và Envoy**. Context nguồn: **Bảng tổng quan API / Process và code quality**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$result = Process::timeout(30)->run('vendor/bin/pint --test');
// Output: ProcessResult chứa exit status, stdout/stderr và trạng thái timeout của child process.
```

**Bản chất.** `Process::run()` chạy child process; `timeout()` đặt deadline. Host/container working directory và environment là một phần contract.

**Khi dùng.** Dùng khi cần boundary OS process; giới hạn timeout/output, redact secret và map exit code rõ.

> [!IMPORTANT]
> Process success chỉ nói child trả exit code thành công. Không ghép secret vào shell string và không coi output text là business proof.

## Khi dùng

Dùng khi cần boundary OS process; giới hạn timeout/output, redact secret và map exit code rõ.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [vendor/bin/sail](./catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-vendor-bin-sail)
- [vendor/bin/pint --test](./catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-vendor-bin-pint-test)
- [php artisan tinker](./catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-php-artisan-tinker)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/14-local-development-tooling/sail-pint-tinker-and-envoy.md`.
- Bài nguồn: **Sail, Pint, Tinker và Envoy**; context: **Bảng tổng quan API / Process và code quality**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
