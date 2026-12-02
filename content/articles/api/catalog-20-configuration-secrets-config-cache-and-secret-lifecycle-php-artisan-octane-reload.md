---
id: catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-php-artisan-octane-reload
title: php artisan octane:reload
summary: "Tra cứu php artisan octane:reload: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Configuration & Secrets
language: PHP
source: Laravel Framework 13.x / api-catalog/20-configuration-secrets/config-cache-and-secret-lifecycle.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, configuration-secrets, php-artisan-octane-reload]
related: [catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-env, catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config, catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config-2]
updated: 2026-12-02
---
# php artisan octane:reload

## Bản chất

`php artisan octane:reload` là API được tách riêng từ bài **Config cache và secret lifecycle**. Context nguồn: **Resolve và đọc config / Cache artifact và process lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```bash
php artisan octane:reload
# Output: Octane yêu cầu worker reload; process manager/Octane runtime phải hoàn tất việc thay worker để nạp config mới.
```

**Bản chất.** `octane:reload` điều khiển lifecycle worker của Octane, nơi application state và config có thể sống qua nhiều request. Nó khác `queue:restart`: một command tác động HTTP worker, command kia tác động queue worker.

**Khi dùng.** Dùng khi Octane đã được cài và runtime hỗ trợ command này, trong rollout code/config/secret. Sau reload vẫn cần kiểm tra old worker đã drain, request đang chạy không bị cắt sai và supervisor/container health gate đã nhận process mới.

> [!IMPORTANT]
> Khi kiểm tra, gửi request có config version đã redact trước và sau reload, đồng thời quan sát process start time. Không coi `octane:reload` là proof secret đã rotate an toàn nếu còn worker cũ hoặc cache layer giữ response/config cũ.

## Khi dùng

Dùng khi Octane đã được cài và runtime hỗ trợ command này, trong rollout code/config/secret. Sau reload vẫn cần kiểm tra old worker đã drain, request đang chạy không bị cắt sai và supervisor/container health gate đã nhận process mới.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [env()](./catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-env)
- [config()](./catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config)
- [config([...])](./catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config-2)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/20-configuration-secrets/config-cache-and-secret-lifecycle.md`.
- Bài nguồn: **Config cache và secret lifecycle**; context: **Resolve và đọc config / Cache artifact và process lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
