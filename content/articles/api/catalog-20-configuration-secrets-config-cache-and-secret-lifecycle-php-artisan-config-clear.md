---
id: catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-php-artisan-config-clear
title: php artisan config:clear
summary: "Tra cứu php artisan config:clear: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Configuration & Secrets
language: PHP
source: Laravel Framework 13.x / api-catalog/20-configuration-secrets/config-cache-and-secret-lifecycle.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, configuration-secrets, php-artisan-config-clear]
related: [catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-env, catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config, catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config-2]
updated: 2026-12-02
---
# php artisan config:clear

## Bản chất

`php artisan config:clear` là API được tách riêng từ bài **Config cache và secret lifecycle**. Context nguồn: **Resolve và đọc config / Cache artifact và process lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```bash
php artisan config:clear
# Output: cache artifact bị xóa; process boot sau đó sẽ resolve configuration theo bootstrap path hiện tại.
```

**Bản chất.** `config:clear` loại bỏ artifact, không restart process đã boot và không cập nhật worker memory. Chạy giữa traffic có thể làm behavior khác nhau giữa process mới/cũ.

**Khi dùng.** Dùng để repair/diagnose có kiểm soát hoặc trước khi rebuild. Trong deploy production nên có release protocol atomic thay vì clear cache tùy ý trên instance đang phục vụ.

> [!WARNING]
> `config:clear` không làm process đang chạy quên config cũ. Nếu instance mới boot uncached trong khi instance cũ dùng artifact cũ, behavior có thể lệch giữa request và rollback khó đoán.

## Khi dùng

Dùng để repair/diagnose có kiểm soát hoặc trước khi rebuild. Trong deploy production nên có release protocol atomic thay vì clear cache tùy ý trên instance đang phục vụ.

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
