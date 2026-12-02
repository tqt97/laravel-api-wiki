---
id: catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-vendor-bin-sail
title: vendor/bin/sail
summary: "Tra cứu vendor/bin/sail: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Local Tooling
language: PHP
source: Laravel Framework 13.x / api-catalog/14-local-development-tooling/sail-pint-tinker-and-envoy.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, local-development-tooling, vendor-bin-sail]
related: [catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-process-run, catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-vendor-bin-pint-test, catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-php-artisan-tinker]
updated: 2026-12-02
---
# vendor/bin/sail

## Bản chất

`vendor/bin/sail` là API được tách riêng từ bài **Sail, Pint, Tinker và Envoy**. Context nguồn: **Bảng tổng quan API / Process và code quality**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```shell
./vendor/bin/sail artisan migrate:status
# Output: command chạy trong container/service context của Sail, dùng dependency/connection của container.
```

**Bản chất.** Sail là wrapper Docker Compose cho local development. Nó chọn container, volume, network và environment theo project; không tự chứng minh production image/topology tương đương.

**Khi dùng.** Dùng để chạy app/queue/database local nhất quán với team. Pin image/extension, healthcheck và seed fixture.

> [!WARNING]
> “Chạy được trên Sail” không chứng minh production host, proxy, supervisor, cloud driver hoặc permission giống nhau. Ghi image/compose/env khi dùng kết quả làm evidence.

## Khi dùng

Dùng để chạy app/queue/database local nhất quán với team. Pin image/extension, healthcheck và seed fixture.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Process::run()](./catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-process-run)
- [vendor/bin/pint --test](./catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-vendor-bin-pint-test)
- [php artisan tinker](./catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-php-artisan-tinker)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/14-local-development-tooling/sail-pint-tinker-and-envoy.md`.
- Bài nguồn: **Sail, Pint, Tinker và Envoy**; context: **Bảng tổng quan API / Process và code quality**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
