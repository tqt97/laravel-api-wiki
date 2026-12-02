---
id: catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-dual-read-secret-rotation
title: Dual-read secret rotation
summary: "Tra cứu Dual-read secret rotation: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Configuration & Secrets
language: PHP
source: Laravel Framework 13.x / api-catalog/20-configuration-secrets/config-cache-and-secret-lifecycle.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, configuration-secrets, dual-read-secret-rotation]
related: [catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-env, catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config, catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config-2]
updated: 2026-12-02
---
# Dual-read secret rotation

## Bản chất

`Dual-read secret rotation` là API được tách riêng từ bài **Config cache và secret lifecycle**. Context nguồn: **Cache artifact và process lifecycle / Secret rotation**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$keys = array_values(array_filter([
    config('services.provider.current_key'),
    config('services.provider.previous_key'),
]));

$verifiedWith = collect($keys)->first(
    fn (string $key): bool => is_string($signature)
        && preg_match('/\A[a-f0-9]{64}\z/', $signature) === 1
        && hash_equals(hash_hmac('sha256', $raw, $key), $signature)
);

if ($verifiedWith === null) {
    throw new UnauthorizedHttpException('Invalid signature.');
}

// Output: consumer chấp nhận current/previous trong overlap window; signature sai bị từ chối, chỉ phát hành/sign bằng current.
```

**Bản chất.** Dual-read cho phép deploy consumer trước khi revoke secret cũ. Current/previous phải có version, expiry và metric để biết khi nào old traffic đã biến mất.

**Khi dùng.** Dùng cho webhook/HMAC/provider key nếu provider hỗ trợ overlap. Quy trình là add new → deploy readers → switch writers → observe → revoke old; rollback phải còn verify được dữ liệu trong window.

> [!NOTE]
> Khi kiểm tra, metric phải cho biết còn bao nhiêu verification bằng `previous_key`; chỉ revoke khi usage về 0 hoặc nằm trong ngưỡng được phê duyệt, không dựa vào thời gian ước lượng.

> [!WARNING]
> `APP_PREVIOUS_KEYS` không xác thực HMAC và không làm API token cũ tự hợp lệ. HMAC cần dual-read như sample này; token/provider key cần revoke, scope và overlap policy riêng.

## Khi dùng

Dùng cho webhook/HMAC/provider key nếu provider hỗ trợ overlap. Quy trình là add new → deploy readers → switch writers → observe → revoke old; rollback phải còn verify được dữ liệu trong window.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [env()](./catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-env)
- [config()](./catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config)
- [config([...])](./catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config-2)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/20-configuration-secrets/config-cache-and-secret-lifecycle.md`.
- Bài nguồn: **Config cache và secret lifecycle**; context: **Cache artifact và process lifecycle / Secret rotation**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
