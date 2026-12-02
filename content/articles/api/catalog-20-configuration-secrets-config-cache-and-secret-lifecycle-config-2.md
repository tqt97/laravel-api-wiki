---
id: catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config-2
title: config([...])
summary: "Tra cứu config([...]): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Configuration & Secrets
language: PHP
source: Laravel Framework 13.x / api-catalog/20-configuration-secrets/config-cache-and-secret-lifecycle.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, configuration-secrets, config]
related: [catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-env, catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config, catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-app-configurationiscached]
updated: 2026-12-02
---
# config([...])

## Bản chất

`config([...])` là API được tách riêng từ bài **Config cache và secret lifecycle**. Context nguồn: **Mô hình configuration lifecycle / Resolve và đọc config**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
config(['services.payments.timeout' => 1]);

$timeout = config('services.payments.timeout');
// Output: process hiện tại đọc 1; file .env, cache artifact và worker khác không thay đổi.
```

**Bản chất.** Gọi `config()` với array ghi vào in-memory repository của process hiện tại. Nó không persist, không rebuild cache và không đồng bộ giữa PHP-FPM workers/queue workers.

**Khi dùng.** Dùng trong test hoặc bootstrap override có chủ đích. Không dùng để rotate secret production hay làm feature flag phân tán; các process khác sẽ giữ value khác nhau.

> [!WARNING]
> Runtime config mutation trong long-lived process có thể rò state sang request/job sau nếu không reset; tránh ghi config theo input user.

> [!IMPORTANT]
> Khi kiểm tra, ghi config trong một test/request không được làm worker hoặc process kế tiếp nhận value đó. Nếu request A đổi timeout và request B thấy giá trị mới ngoài chủ đích, process đã có shared mutable state nguy hiểm.

## Khi dùng

Dùng trong test hoặc bootstrap override có chủ đích. Không dùng để rotate secret production hay làm feature flag phân tán; các process khác sẽ giữ value khác nhau.

## Khi không dùng

> [!WARNING] > Runtime config mutation trong long-lived process có thể rò state sang request/job sau nếu không reset; tránh ghi config theo input user.

## API liên quan

- [env()](./catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-env)
- [config()](./catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config)
- [app()->configurationIsCached()](./catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-app-configurationiscached)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/20-configuration-secrets/config-cache-and-secret-lifecycle.md`.
- Bài nguồn: **Config cache và secret lifecycle**; context: **Mô hình configuration lifecycle / Resolve và đọc config**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
