---
id: catalog-16-external-resilience-http-resilience-timeouts-retries-retry
title: retry()
summary: "Tra cứu retry(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / External Resilience
language: PHP
source: Laravel Framework 13.x / api-catalog/16-external-resilience/http-resilience-timeouts-retries.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, external-resilience, retry]
related: [catalog-16-external-resilience-http-resilience-timeouts-retries-connecttimeout, catalog-16-external-resilience-http-resilience-timeouts-retries-timeout, catalog-16-external-resilience-http-resilience-timeouts-retries-retry-2]
updated: 2026-12-02
---
# retry()

## Bản chất

`retry()` là API được tách riêng từ bài **HTTP resilience: timeout, retry và circuit budget**. Context nguồn: **Thiết lập timeout / Retry và phân loại lỗi**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = Http::retry(
    [200, 500, 1000],
    throw: false,
)->get($endpoint);

// Output: tối đa bốn attempt với backoff định trước; response cuối cùng được trả thay vì tự ném exception.
```

**Bản chất.** `retry()` điều phối nhiều attempt và khoảng nghỉ giữa chúng. Mảng delay tạo backoff theo từng lần retry; tổng budget phải tính cả delay và thời gian xử lý response.

**Khi dùng.** Dùng cho lỗi transient như connection reset, timeout, 429 hoặc 5xx khi policy cho phép. Thêm jitter ở lớp orchestration nếu nhiều worker cùng retry; tôn trọng `Retry-After` thay vì áp delay mù.

**Không nên dùng.** Không retry validation/auth failure hoặc mutation không có idempotency/dedupe. HTTP status 500 không tự chứng minh operation chưa thành công.

> [!WARNING]
> Khi kiểm tra, nếu fake response trả 503 hai lần rồi 200, kiểm tra số lần request và tổng delay; nếu provider nhận mutation nhưng client mất response, test phải kết luận `unknown`, không kết luận `failed`.

## Khi dùng

Dùng cho lỗi transient như connection reset, timeout, 429 hoặc 5xx khi policy cho phép. Thêm jitter ở lớp orchestration nếu nhiều worker cùng retry; tôn trọng `Retry-After` thay vì áp delay mù.

## Khi không dùng

**Không nên dùng.** Không retry validation/auth failure hoặc mutation không có idempotency/dedupe.

## API liên quan

- [connectTimeout()](./catalog-16-external-resilience-http-resilience-timeouts-retries-connecttimeout)
- [timeout()](./catalog-16-external-resilience-http-resilience-timeouts-retries-timeout)
- [retry()](./catalog-16-external-resilience-http-resilience-timeouts-retries-retry-2)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/16-external-resilience/http-resilience-timeouts-retries.md`.
- Bài nguồn: **HTTP resilience: timeout, retry và circuit budget**; context: **Thiết lập timeout / Retry và phân loại lỗi**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
