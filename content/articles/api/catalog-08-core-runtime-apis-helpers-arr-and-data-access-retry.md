---
id: catalog-08-core-runtime-apis-helpers-arr-and-data-access-retry
title: retry()
summary: "Tra cứu retry(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, retry]
related: [catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set, catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill]
updated: 2026-12-02
---
# retry()

## Bản chất

`retry()` là API được tách riêng từ bài **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**. Context nguồn: **Arr cho array shape / Presence và fallback**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$profile = retry(
    3,
    fn () => $provider->fetchProfile($userId),
    fn (int $attempt) => $attempt * 100,
    fn (Throwable $e) => $e instanceof TemporaryProviderException,
);
// Output: tối đa 3 lần thử; chỉ retry exception transient với delay tăng dần.
```

**Bản chất.** `retry()` gọi lại callback khi exception thỏa predicate và giữ retry trong call stack; nó không phải queue retry.

**Khi dùng.** Dùng cho operation idempotent/idempotency-key, lỗi transient và deadline tổng rõ.

> [!IMPORTANT]
> Callback gửi email/charge tiền/tạo record có thể lặp side effect. Test attempt count, non-retryable exception, delay và timeout provider.

## Khi dùng

Dùng cho operation idempotent/idempotency-key, lỗi transient và deadline tổng rõ.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [data_get()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-get)
- [data_set()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-set)
- [data_fill()](./catalog-08-core-runtime-apis-helpers-arr-and-data-access-data-fill)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/08-core-runtime-apis/helpers-arr-and-data-access.md`.
- Bài nguồn: **Laravel Helpers, `Arr` và thao tác dữ liệu lồng nhau**; context: **Arr cho array shape / Presence và fallback**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
