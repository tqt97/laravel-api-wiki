---
id: catalog-16-external-resilience-http-resilience-timeouts-retries-timeout
title: timeout()
summary: "Tra cứu timeout(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / External Resilience
language: PHP
source: Laravel Framework 13.x / api-catalog/16-external-resilience/http-resilience-timeouts-retries.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, external-resilience, timeout]
related: [catalog-16-external-resilience-http-resilience-timeouts-retries-connecttimeout, catalog-16-external-resilience-http-resilience-timeouts-retries-retry, catalog-16-external-resilience-http-resilience-timeouts-retries-retry-2]
updated: 2026-12-02
---
# timeout()

## Bản chất

`timeout()` là API được tách riêng từ bài **HTTP resilience: timeout, retry và circuit budget**. Context nguồn: **Mô hình deadline / Thiết lập timeout**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = Http::connectTimeout(2)
    ->timeout(8)
    ->post($endpoint, $payload);

// Output: mỗi attempt bị hủy khi vượt quá 8 giây; provider có thể đã xử lý request trước khi client timeout.
```

**Bản chất.** `timeout()` giới hạn thời gian chờ của một request attempt. Timeout ở client là trạng thái “không biết kết quả”, không phải bằng chứng provider chưa commit.

**Khi dùng.** Chọn timeout theo latency SLO của provider và caller. Với mutation, truyền idempotency key và lưu attempt state để có thể query/reconcile sau timeout.

> [!IMPORTANT]
> Không tự động retry một POST chỉ vì `timeout()` ném exception; provider có thể đã tạo side effect.

## Khi dùng

Chọn timeout theo latency SLO của provider và caller. Với mutation, truyền idempotency key và lưu attempt state để có thể query/reconcile sau timeout.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [connectTimeout()](./catalog-16-external-resilience-http-resilience-timeouts-retries-connecttimeout)
- [retry()](./catalog-16-external-resilience-http-resilience-timeouts-retries-retry)
- [retry()](./catalog-16-external-resilience-http-resilience-timeouts-retries-retry-2)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/16-external-resilience/http-resilience-timeouts-retries.md`.
- Bài nguồn: **HTTP resilience: timeout, retry và circuit budget**; context: **Mô hình deadline / Thiết lập timeout**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
