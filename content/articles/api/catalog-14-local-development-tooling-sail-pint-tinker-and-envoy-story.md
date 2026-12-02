---
id: catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-story
title: @story
summary: "Tra cứu @story: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Local Tooling
language: PHP
source: Laravel Framework 13.x / api-catalog/14-local-development-tooling/sail-pint-tinker-and-envoy.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, local-development-tooling, story]
related: [catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-vendor-bin-sail, catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-process-run, catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-vendor-bin-pint-test]
updated: 2026-12-02
---
# @story

## Bản chất

`@story` là API được tách riêng từ bài **Sail, Pint, Tinker và Envoy**. Context nguồn: **Application inspection / Remote orchestration**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
@task('restart_workers')
    cd {{ $release }} && php artisan queue:restart
@endtask

@story('deploy')
    update_code
    restart_workers
@endstory
# Output: Envoy chạy các task theo thứ tự; mỗi bước có exit/failure/rollback policy riêng.
```

**Bản chất.** `@task` mô tả remote shell step; `@story` ghép workflow. Envoy điều phối, không tự cung cấp deploy lock, healthcheck, supervisor hoặc transaction rollback.

**Khi dùng.** Dùng cho workflow nhiều host/step có idempotency và release strategy rõ.

> [!IMPORTANT]
> Mỗi task phải idempotent, timeout được, không log secret và có rollback/abort behavior. Migration/destructive task cần lock, backup và healthcheck riêng.

## Khi dùng

Dùng cho workflow nhiều host/step có idempotency và release strategy rõ.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [vendor/bin/sail](./catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-vendor-bin-sail)
- [Process::run()](./catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-process-run)
- [vendor/bin/pint --test](./catalog-14-local-development-tooling-sail-pint-tinker-and-envoy-vendor-bin-pint-test)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/14-local-development-tooling/sail-pint-tinker-and-envoy.md`.
- Bài nguồn: **Sail, Pint, Tinker và Envoy**; context: **Application inspection / Remote orchestration**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
