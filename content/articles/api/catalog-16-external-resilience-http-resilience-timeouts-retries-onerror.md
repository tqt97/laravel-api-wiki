---
id: catalog-16-external-resilience-http-resilience-timeouts-retries-onerror
title: onError()
summary: "Tra cứu onError(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / External Resilience
language: PHP
source: Laravel Framework 13.x / api-catalog/16-external-resilience/http-resilience-timeouts-retries.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, external-resilience, onerror]
related: [catalog-16-external-resilience-http-resilience-timeouts-retries-connecttimeout, catalog-16-external-resilience-http-resilience-timeouts-retries-timeout, catalog-16-external-resilience-http-resilience-timeouts-retries-retry]
updated: 2026-12-02
---
# onError()

## Bản chất

`onError()` là API được tách riêng từ bài **HTTP resilience: timeout, retry và circuit budget**. Context nguồn: **Retry và phân loại lỗi / Xử lý response và unknown outcome**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = Http::onError(function ($response) use ($requestId): void {
    logger()->warning('provider_http_error', [
        'request_id' => $requestId,
        'status' => $response->status(),
    ]);
})->get($endpoint);

// Output: callback chạy khi response không thành công; response vẫn được trả để caller quyết định bước tiếp theo.
```

**Bản chất.** `onError()` là hook quan sát response failure; nó không tự retry, không tự throw và không được coi là recovery policy.

**Khi dùng.** Dùng để ghi metric/correlation ID đã redacted hoặc thêm telemetry. Không ghi bearer token, request body chứa PII hay toàn bộ response secret vào log; không để callback làm thay đổi business state trước khi caller phân loại lỗi.

> [!WARNING]
> Nếu callback increment counter nghiệp vụ hoặc cập nhật order, cùng một response lỗi có thể tạo side effect lặp khi caller retry; callback chỉ nên quan sát và phát metric có khóa dedupe.

## Khi dùng

Dùng để ghi metric/correlation ID đã redacted hoặc thêm telemetry. Không ghi bearer token, request body chứa PII hay toàn bộ response secret vào log; không để callback làm thay đổi business state trước khi caller phân loại lỗi.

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
