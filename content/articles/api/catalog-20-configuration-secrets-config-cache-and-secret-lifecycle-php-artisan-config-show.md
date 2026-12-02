---
id: catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-php-artisan-config-show
title: php artisan config:show
summary: "Tra cứu php artisan config:show: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Configuration & Secrets
language: PHP
source: Laravel Framework 13.x / api-catalog/20-configuration-secrets/config-cache-and-secret-lifecycle.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, configuration-secrets, php-artisan-config-show]
related: [catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-env, catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config, catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config-2]
updated: 2026-12-02
---
# php artisan config:show

## Bản chất

`php artisan config:show` là API được tách riêng từ bài **Config cache và secret lifecycle**. Context nguồn: **Resolve và đọc config / Cache artifact và process lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```bash
php artisan config:show services.payments
# Output: in ra subtree config đã resolve; giá trị nhạy cảm có thể xuất hiện nguyên văn.
```

**Bản chất.** `config:show` đọc configuration repository của application bootstrap và hiển thị một subtree hoặc key đã resolve. Nó là công cụ chẩn đoán, không phải API để service runtime đọc config và không tự redaction secret.

**Khi dùng.** Dùng ở terminal được kiểm soát để đối chiếu key, type và release config khi deploy. Chỉ chọn subtree không nhạy cảm hoặc redirect output vào nơi có retention phù hợp; với secret, kiểm tra presence/version đã redact thay vì in value.

> [!WARNING]
> Khi kiểm tra, chạy trên CI/log collector có thể làm API key, password hoặc private key lọt vào log. Không đưa `config:show` vào health endpoint hoặc pipeline mặc định; test cả trường hợp command failure không echo thêm secret vào exception.

## Khi dùng

Dùng ở terminal được kiểm soát để đối chiếu key, type và release config khi deploy. Chỉ chọn subtree không nhạy cảm hoặc redirect output vào nơi có retention phù hợp; với secret, kiểm tra presence/version đã redact thay vì in value.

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
