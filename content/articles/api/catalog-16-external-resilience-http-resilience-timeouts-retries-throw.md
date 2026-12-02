---
id: catalog-16-external-resilience-http-resilience-timeouts-retries-throw
title: throw()
summary: "Tra cứu throw(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / External Resilience
language: PHP
source: Laravel Framework 13.x / api-catalog/16-external-resilience/http-resilience-timeouts-retries.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, external-resilience, throw]
related: [catalog-16-external-resilience-http-resilience-timeouts-retries-connecttimeout, catalog-16-external-resilience-http-resilience-timeouts-retries-timeout, catalog-16-external-resilience-http-resilience-timeouts-retries-retry]
updated: 2026-12-02
---
# throw()

## Bản chất

`throw()` là API được tách riêng từ bài **HTTP resilience: timeout, retry và circuit budget**. Context nguồn: **Retry và phân loại lỗi / Xử lý response và unknown outcome**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = Http::timeout(3)
    ->throw()
    ->get($endpoint);

$data = $response->json();
// Output: response 4xx/5xx chuyển thành RequestException; response 2xx tiếp tục được đọc.
```

**Bản chất.** `throw()` biến HTTP failure thành exception sau khi request hoàn tất. Nó không biến timeout/connection failure thành một HTTP response và không phân loại business error trong body JSON.

**Khi dùng.** Dùng ở service boundary khi caller muốn flow exception rõ ràng. Bắt exception ở lớp có đủ context để quyết định retry, fallback hoặc mark unknown; không bắt rồi trả `null` làm mất nguyên nhân.

> [!NOTE]
> `throw()` phù hợp với flow fail-fast, còn policy retry nên đặt trước hoặc ở lớp orchestration. Test riêng `4xx`, `5xx`, `ConnectionException` và response 2xx có body lỗi nghiệp vụ.

## Khi dùng

Dùng ở service boundary khi caller muốn flow exception rõ ràng. Bắt exception ở lớp có đủ context để quyết định retry, fallback hoặc mark unknown; không bắt rồi trả `null` làm mất nguyên nhân.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [connectTimeout()](./catalog-16-external-resilience-http-resilience-timeouts-retries-connecttimeout)
- [timeout()](./catalog-16-external-resilience-http-resilience-timeouts-retries-timeout)
- [retry()](./catalog-16-external-resilience-http-resilience-timeouts-retries-retry)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/16-external-resilience/http-resilience-timeouts-retries.md`.
- Bài nguồn: **HTTP resilience: timeout, retry và circuit budget**; context: **Retry và phân loại lỗi / Xử lý response và unknown outcome**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
