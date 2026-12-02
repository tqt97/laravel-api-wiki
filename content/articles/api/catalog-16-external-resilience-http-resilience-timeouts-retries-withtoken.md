---
id: catalog-16-external-resilience-http-resilience-timeouts-retries-withtoken
title: withToken()
summary: "Tra cứu withToken(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / External Resilience
language: PHP
source: Laravel Framework 13.x / api-catalog/16-external-resilience/http-resilience-timeouts-retries.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, external-resilience, withtoken]
related: [catalog-16-external-resilience-http-resilience-timeouts-retries-connecttimeout, catalog-16-external-resilience-http-resilience-timeouts-retries-timeout, catalog-16-external-resilience-http-resilience-timeouts-retries-retry]
updated: 2026-12-02
---
# withToken()

## Bản chất

`withToken()` là API được tách riêng từ bài **HTTP resilience: timeout, retry và circuit budget**. Context nguồn: **Retry và phân loại lỗi / Xử lý response và unknown outcome**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = Http::withToken($accessToken)
    ->acceptJson()
    ->get($endpoint);

// Output: request có Authorization: Bearer ...; token hết hạn vẫn có thể trả 401.
```

**Bản chất.** `withToken()` chỉ thêm bearer credential vào request. Nó không quản lý refresh token, scope, audience, clock skew hoặc retry 401.

**Khi dùng.** Dùng token ngắn hạn đã được resolve ở auth boundary. Nếu retry sau refresh, phải bảo đảm chỉ một flow refresh token hợp lệ và không retry vô hạn khi provider tiếp tục trả 401.

> [!IMPORTANT]
> Không đưa token vào URL, exception message hoặc log request. Với 401, phân biệt token hết hạn với thiếu scope; refresh token không sửa được lỗi authorization cố định.

## Khi dùng

Dùng token ngắn hạn đã được resolve ở auth boundary. Nếu retry sau refresh, phải bảo đảm chỉ một flow refresh token hợp lệ và không retry vô hạn khi provider tiếp tục trả 401.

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
