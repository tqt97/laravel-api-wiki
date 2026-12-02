---
id: catalog-16-external-resilience-http-resilience-timeouts-retries-http-pool
title: Http::pool()
summary: "Tra cứu Http::pool(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / External Resilience
language: PHP
source: Laravel Framework 13.x / api-catalog/16-external-resilience/http-resilience-timeouts-retries.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, external-resilience, http-pool]
related: [catalog-16-external-resilience-http-resilience-timeouts-retries-connecttimeout, catalog-16-external-resilience-http-resilience-timeouts-retries-timeout, catalog-16-external-resilience-http-resilience-timeouts-retries-retry]
updated: 2026-12-02
---
# Http::pool()

## Bản chất

`Http::pool()` là API được tách riêng từ bài **HTTP resilience: timeout, retry và circuit budget**. Context nguồn: **Retry và phân loại lỗi / Xử lý response và unknown outcome**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$responses = Http::pool(function (Pool $pool) use ($urls) {
    return collect($urls)
        ->map(fn (string $url) => $pool->as($url)->timeout(2)->get($url))
        ->all();
});

// Output: nhiều request chạy song song; từng response có thể thành công/thất bại độc lập.
```

**Bản chất.** Pool tăng throughput bằng concurrency, nhưng tổng số request đồng thời có thể vượt capacity của provider hoặc connection pool của app.

**Khi dùng.** Giới hạn kích thước pool, đặt timeout từng request, xử lý partial failure và giữ thứ tự/identity bằng key. Không dùng pool để biến nhiều mutation độc lập thành một transaction phân tán.

> [!WARNING]
> Khi kiểm tra, với pool gồm `n` URL, downstream phải thấy tối đa `n` request đồng thời trong một batch; một response lỗi không được làm mất kết quả của các key khác hoặc khiến toàn batch bị coi là atomic.

## Khi dùng

Giới hạn kích thước pool, đặt timeout từng request, xử lý partial failure và giữ thứ tự/identity bằng key. Không dùng pool để biến nhiều mutation độc lập thành một transaction phân tán.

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
