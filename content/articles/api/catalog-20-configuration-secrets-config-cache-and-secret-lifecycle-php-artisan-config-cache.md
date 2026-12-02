---
id: catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-php-artisan-config-cache
title: php artisan config:cache
summary: "Tra cứu php artisan config:cache: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Configuration & Secrets
language: PHP
source: Laravel Framework 13.x / api-catalog/20-configuration-secrets/config-cache-and-secret-lifecycle.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, configuration-secrets, php-artisan-config-cache]
related: [catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-env, catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config, catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config-2]
updated: 2026-12-02
---
# php artisan config:cache

## Bản chất

`php artisan config:cache` là API được tách riêng từ bài **Config cache và secret lifecycle**. Context nguồn: **Resolve và đọc config / Cache artifact và process lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```bash
php artisan config:cache
# Output: config được tổng hợp thành cache artifact; .env sẽ không được load trong bootstrap của release đó.
```

**Bản chất.** Command xóa/rebuild configuration cache theo deploy lifecycle. Giá trị được resolve tại thời điểm command chạy, nên secret injection timing quyết định artifact chứa gì.

**Khi dùng.** Chạy trong build/release step sau khi environment/secret đã được cung cấp theo policy. Kiểm tra config không chứa closure và không tạo artifact plaintext ở nơi không kiểm soát.

> [!IMPORTANT]
> Khi kiểm tra, build cache trước khi inject secret sẽ tạo artifact rỗng/cũ dù command thành công. Release gate phải đọc một version/presence đã redact từ đúng artifact trước khi restart process.

## Khi dùng

Chạy trong build/release step sau khi environment/secret đã được cung cấp theo policy. Kiểm tra config không chứa closure và không tạo artifact plaintext ở nơi không kiểm soát.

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
