---
id: catalog-16-external-resilience-http-resilience-timeouts-retries-connecttimeout
title: connectTimeout()
summary: "Tra cứu connectTimeout(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / External Resilience
language: PHP
source: Laravel Framework 13.x / api-catalog/16-external-resilience/http-resilience-timeouts-retries.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, external-resilience, connecttimeout]
related: [catalog-16-external-resilience-http-resilience-timeouts-retries-timeout, catalog-16-external-resilience-http-resilience-timeouts-retries-retry, catalog-16-external-resilience-http-resilience-timeouts-retries-retry-2]
updated: 2026-12-02
---
# connectTimeout()

## Bản chất

`connectTimeout()` là API được tách riêng từ bài **HTTP resilience: timeout, retry và circuit budget**. Context nguồn: **Mô hình deadline / Thiết lập timeout**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = Http::connectTimeout(2)
    ->timeout(8)
    ->get($endpoint);

// Output: kết nối phải thiết lập trong 2 giây; toàn bộ attempt không vượt quá 8 giây.
```

**Bản chất.** `connectTimeout()` giới hạn thời gian mở kết nối TCP/TLS tới provider. Nó không đảm bảo provider đã nhận request hoặc response sẽ quay về trong cùng khoảng thời gian.

**Khi dùng.** Đặt giá trị thấp hơn attempt timeout để fail nhanh khi DNS/network/provider unreachable. Điều chỉnh theo topology proxy, TLS handshake và vùng địa lý; không dùng một giá trị cứng cho mọi provider.

> [!NOTE]
> Khi kiểm tra, khi connect bị treo, `connectTimeout(2)` phải kết thúc attempt gần mốc 2 giây; nếu request vẫn chờ tới 8 giây thì phần chậm nằm sau connect phase và cần đo bằng timeout tổng.

## Khi dùng

Đặt giá trị thấp hơn attempt timeout để fail nhanh khi DNS/network/provider unreachable. Điều chỉnh theo topology proxy, TLS handshake và vùng địa lý; không dùng một giá trị cứng cho mọi provider.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [timeout()](./catalog-16-external-resilience-http-resilience-timeouts-retries-timeout)
- [retry()](./catalog-16-external-resilience-http-resilience-timeouts-retries-retry)
- [retry()](./catalog-16-external-resilience-http-resilience-timeouts-retries-retry-2)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/16-external-resilience/http-resilience-timeouts-retries.md`.
- Bài nguồn: **HTTP resilience: timeout, retry và circuit budget**; context: **Mô hình deadline / Thiết lập timeout**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
