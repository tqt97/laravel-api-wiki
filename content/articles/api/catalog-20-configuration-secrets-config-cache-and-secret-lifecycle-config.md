---
id: catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config
title: config()
summary: "Tra cứu config(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Configuration & Secrets
language: PHP
source: Laravel Framework 13.x / api-catalog/20-configuration-secrets/config-cache-and-secret-lifecycle.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, configuration-secrets, config]
related: [catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-env, catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config-2, catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-app-configurationiscached]
updated: 2026-12-02
---
# config()

## Bản chất

`config()` là API được tách riêng từ bài **Config cache và secret lifecycle**. Context nguồn: **Mô hình configuration lifecycle / Resolve và đọc config**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$timeout = (int) config('services.payments.timeout', 3);
$baseUrl = (string) config('services.payments.base_url');

// Output: application đọc config repository đã được resolve, có fallback nếu key không tồn tại.
```

**Bản chất.** `config()` đọc giá trị từ configuration repository đã boot. Đây là boundary ổn định để service/controller nhận setting mà không biết secret được inject từ đâu.

**Khi dùng.** Dùng key namespaced, type cast/validate ở config boundary và fail fast khi value bắt buộc thiếu. Config object nên được inject vào service nếu cần testability hoặc snapshot rõ hơn.

> [!NOTE]
> Khi kiểm tra, cùng một process/release phải trả đúng type và version config đã deploy; missing required key phải fail tại startup/health gate, không đợi tới request charge đầu tiên.

## Khi dùng

Dùng key namespaced, type cast/validate ở config boundary và fail fast khi value bắt buộc thiếu. Config object nên được inject vào service nếu cần testability hoặc snapshot rõ hơn.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [env()](./catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-env)
- [config([...])](./catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config-2)
- [app()->configurationIsCached()](./catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-app-configurationiscached)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/20-configuration-secrets/config-cache-and-secret-lifecycle.md`.
- Bài nguồn: **Config cache và secret lifecycle**; context: **Mô hình configuration lifecycle / Resolve và đọc config**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
