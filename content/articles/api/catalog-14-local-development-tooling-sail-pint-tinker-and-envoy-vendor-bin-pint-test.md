---
id: catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-vendor-bin-pint-test
title: vendor/bin/pint --test
summary: "Tra cứu vendor/bin/pint --test: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Local Tooling
language: PHP
source: Laravel Framework 13.x / api-catalog/14-local-development-tooling/sail-pint-tinker-and-envoy.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, local-development-tooling, vendor-bin-pint-test]
related: [catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-vendor-bin-sail, catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-process-run, catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-php-artisan-tinker]
updated: 2026-12-02
---
# vendor/bin/pint --test

## Bản chất

`vendor/bin/pint --test` là API được tách riêng từ bài **Sail, Pint, Tinker và Envoy**. Context nguồn: **Bảng tổng quan API / Process và code quality**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```shell
vendor/bin/pint --test
# Output: exit code 0 nếu style pass; non-zero nếu file vi phạm; chế độ --test không sửa file.
```

**Bản chất.** Pint kiểm tra/format coding style. Nó không phân tích behavior, database contract, security hoặc type correctness đầy đủ.

**Khi dùng.** Dùng `--test` trong CI; formatter mutation chạy riêng và phải review diff.

> [!NOTE]
> Pint pass không thay static analysis/test. Test command với đúng PHP/version/config vì rule hoặc plugin drift có thể đổi kết quả.

## Khi dùng

Dùng `--test` trong CI; formatter mutation chạy riêng và phải review diff.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [vendor/bin/sail](./catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-vendor-bin-sail)
- [Process::run()](./catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-process-run)
- [php artisan tinker](./catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-php-artisan-tinker)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/14-local-development-tooling/sail-pint-tinker-and-envoy.md`.
- Bài nguồn: **Sail, Pint, Tinker và Envoy**; context: **Bảng tổng quan API / Process và code quality**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
