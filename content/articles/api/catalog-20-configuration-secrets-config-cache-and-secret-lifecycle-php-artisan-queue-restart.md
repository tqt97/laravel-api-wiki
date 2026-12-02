---
id: catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-php-artisan-queue-restart
title: php artisan queue:restart
summary: "Tra cứu php artisan queue:restart: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Configuration & Secrets
language: PHP
source: Laravel Framework 13.x / api-catalog/20-configuration-secrets/config-cache-and-secret-lifecycle.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, configuration-secrets, php-artisan-queue-restart]
related: [catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-env, catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config, catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config-2]
updated: 2026-12-02
---
# php artisan queue:restart

## Bản chất

`php artisan queue:restart` là API được tách riêng từ bài **Config cache và secret lifecycle**. Context nguồn: **Resolve và đọc config / Cache artifact và process lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```bash
php artisan queue:restart
# Output: worker queue nhận tín hiệu thoát sau job hiện tại; supervisor/Horizon phải tạo worker mới.
```

**Bản chất.** `queue:restart` ghi restart signal vào cache để queue worker thoát thanh lịch sau job hiện tại. Command không tự tạo process mới và không tác động tới PHP-FPM, scheduler hoặc Octane.

**Khi dùng.** Dùng sau config/secret change khi worker phải xử lý xong job hiện tại rồi nạp lại dependency. Supervisor/Horizon phải được cấu hình để khởi động worker mới; nếu worker mất trước khi nhận signal, retry/visibility timeout của queue mới là cơ chế recovery.

> [!WARNING]
> Khi kiểm tra, xác nhận worker cũ đã thoát và worker mới có config version đã redact. Exit code 0 của command chỉ chứng minh restart signal được ghi, không chứng minh mọi worker đã reload.

> [!IMPORTANT]
> Restart signal phải được đọc từ cache store dùng chung mà tất cả worker nhìn thấy. Test nhiều instance với shared cache và kiểm tra worker không nhận signal không bị giữ secret cũ vô thời hạn.

## Khi dùng

Dùng sau config/secret change khi worker phải xử lý xong job hiện tại rồi nạp lại dependency. Supervisor/Horizon phải được cấu hình để khởi động worker mới; nếu worker mất trước khi nhận signal, retry/visibility timeout của queue mới là cơ chế recovery.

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
