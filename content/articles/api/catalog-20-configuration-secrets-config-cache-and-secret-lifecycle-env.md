---
id: catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-env
title: env()
summary: "Tra cứu env(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Configuration & Secrets
language: PHP
source: Laravel Framework 13.x / api-catalog/20-configuration-secrets/config-cache-and-secret-lifecycle.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, configuration-secrets, env]
related: [catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config, catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config-2, catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-app-configurationiscached]
updated: 2026-12-02
---
# env()

## Bản chất

`env()` là API được tách riêng từ bài **Config cache và secret lifecycle**. Context nguồn: **Mô hình configuration lifecycle / Resolve và đọc config**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
// config/services.php
'payments' => [
    'base_url' => env('PAYMENTS_BASE_URL'),
    'timeout' => (int) env('PAYMENTS_TIMEOUT', 3),
    'api_key' => env('PAYMENTS_API_KEY'),
],

// Output: env được resolve khi config bootstrap; application code đọc qua config('services.payments.*').
```

**Bản chất.** `env()` đọc process environment/.env trong giai đoạn config loading. Khi configuration đã cache, Laravel không load `.env`; `env()` trong application code có thể không trả giá trị `.env` mà developer thấy ở local.

**Khi dùng.** Chỉ gọi `env()` trong `config/*.php`, cast kiểu rõ ràng và đặt default an toàn. Không gọi trong controller/service để tránh khác biệt giữa uncached local và cached deployment.

> [!IMPORTANT]
> Không log giá trị `env()` hoặc đưa secret vào exception message, telemetry tag, config dump hay frontend response.

> [!WARNING]
> Khi kiểm tra, chạy cùng code trước và sau `config:cache`; service chỉ đọc `config()` phải giữ behavior ổn định, còn `env()` ngoài config bootstrap phải được xem là lỗi kiến trúc.

## Khi dùng

Chỉ gọi `env()` trong `config/*.php`, cast kiểu rõ ràng và đặt default an toàn. Không gọi trong controller/service để tránh khác biệt giữa uncached local và cached deployment.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [config()](./catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config)
- [config([...])](./catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config-2)
- [app()->configurationIsCached()](./catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-app-configurationiscached)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/20-configuration-secrets/config-cache-and-secret-lifecycle.md`.
- Bài nguồn: **Config cache và secret lifecycle**; context: **Mô hình configuration lifecycle / Resolve và đọc config**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
