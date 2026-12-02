---
id: catalog-16-external-resilience-http-resilience-timeouts-retries-retry-2
title: retry()
summary: "Tra cứu retry(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / External Resilience
language: PHP
source: Laravel Framework 13.x / api-catalog/16-external-resilience/http-resilience-timeouts-retries.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, external-resilience, retry]
related: [catalog-16-external-resilience-http-resilience-timeouts-retries-connecttimeout, catalog-16-external-resilience-http-resilience-timeouts-retries-timeout, catalog-16-external-resilience-http-resilience-timeouts-retries-retry]
updated: 2026-12-02
---
# retry()

## Bản chất

`retry()` là API được tách riêng từ bài **HTTP resilience: timeout, retry và circuit budget**. Context nguồn: **Thiết lập timeout / Retry và phân loại lỗi**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = Http::retry(3, 250, function ($exception, $request) {
    return $exception instanceof ConnectionException
        || ($exception instanceof RequestException
            && $exception->response->status() === 429);
}, throw: false)->get($endpoint);

// Output: chỉ retry lỗi kết nối hoặc rate limit; lỗi validation/4xx khác không bị lặp mù.
```

**Bản chất.** Callback là policy boundary để quyết định attempt tiếp theo dựa trên exception, response và request. Đây là nơi phân biệt transport failure với provider business response.

**Khi dùng.** Giữ callback thuần quyết định, không thực hiện side effect hoặc query DB nặng. Với 429, đọc `Retry-After` nếu provider hỗ trợ; với 5xx, giới hạn attempt và chuyển failure sang queue/reconciliation.

> [!WARNING]
> Callback retry phải quan sát cả exception và response. Một response 409 có thể là duplicate đã xử lý thành công, không nên coi như lỗi để retry vô hạn.

## Khi dùng

Giữ callback thuần quyết định, không thực hiện side effect hoặc query DB nặng. Với 429, đọc `Retry-After` nếu provider hỗ trợ; với 5xx, giới hạn attempt và chuyển failure sang queue/reconciliation.

## Khi không dùng

Một response 409 có thể là duplicate đã xử lý thành công, không nên coi như lỗi để retry vô hạn.

## API liên quan

- [connectTimeout()](./catalog-16-external-resilience-http-resilience-timeouts-retries-connecttimeout)
- [timeout()](./catalog-16-external-resilience-http-resilience-timeouts-retries-timeout)
- [retry()](./catalog-16-external-resilience-http-resilience-timeouts-retries-retry)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/16-external-resilience/http-resilience-timeouts-retries.md`.
- Bài nguồn: **HTTP resilience: timeout, retry và circuit budget**; context: **Thiết lập timeout / Retry và phân loại lỗi**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
