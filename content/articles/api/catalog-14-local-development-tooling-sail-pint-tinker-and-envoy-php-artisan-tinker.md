---
id: catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-php-artisan-tinker
title: php artisan tinker
summary: "Tra cứu php artisan tinker: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Local Tooling
language: PHP
source: Laravel Framework 13.x / api-catalog/14-local-development-tooling/sail-pint-tinker-and-envoy.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, local-development-tooling, php-artisan-tinker]
related: [catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-vendor-bin-sail, catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-process-run, catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-vendor-bin-pint-test]
updated: 2026-12-02
---
# php artisan tinker

## Bản chất

`php artisan tinker` là API được tách riêng từ bài **Sail, Pint, Tinker và Envoy**. Context nguồn: **Process và code quality / Application inspection**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```shell
php artisan tinker
# Output: REPL boot application; query/mutation dùng connection thật của environment hiện tại.
```

**Bản chất.** Tinker boot container/config/database và chạy PHP tương tác. Mọi mutation là side effect thật; command history không tự tạo fixture/replay artifact.

**Khi dùng.** Dùng điều tra nhanh, inspect model/query/config và tạo fixture có kiểm soát. Ghi exact command, environment, DB và tenant scope nếu kết quả là evidence.

> [!WARNING]
> Tinker không có safety rail mặc định cho production/destructive mutation. Read-only query trước, limit/select/orderBy, và dùng fixture/test cho kết quả cần CI/review.

## Khi dùng

Dùng điều tra nhanh, inspect model/query/config và tạo fixture có kiểm soát. Ghi exact command, environment, DB và tenant scope nếu kết quả là evidence.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [vendor/bin/sail](./catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-vendor-bin-sail)
- [Process::run()](./catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-process-run)
- [vendor/bin/pint --test](./catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-vendor-bin-pint-test)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/14-local-development-tooling/sail-pint-tinker-and-envoy.md`.
- Bài nguồn: **Sail, Pint, Tinker và Envoy**; context: **Process và code quality / Application inspection**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
