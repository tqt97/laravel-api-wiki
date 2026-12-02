---
id: catalog-02-http-security-http-client-and-responses-throw
title: throw()
summary: "Tra cứu throw(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, throw]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# throw()

## Bản chất

`throw()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Middleware policy theo phạm vi / Retry có ý nghĩa nghiệp vụ**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$data = Http::timeout(3)
    ->get($endpoint)
    ->throw()
    ->json('data');
// Output: 4xx/5xx ném RequestException; response 2xx mới được đọc vào data.
```

**Bản chất.** `throw()` chuyển failed response thành `RequestException` và giữ response để caller đọc status/body; nó không ném cho mọi connection failure theo cùng một path và không validate schema.

**Khi dùng.** Dùng ở adapter boundary khi exception là contract thuận tiện cho service; catch tại nơi có thể map 401/404/429/5xx khác nhau. Nếu lỗi validation là kết quả bình thường, kiểm tra status thay vì throw rồi nuốt exception.

> [!NOTE]
> Test cả 4xx, 5xx, malformed JSON và connection exception. Redact response body trước khi đưa exception/context vào log hoặc public error.

`retry(3, 100)` có nghĩa tối đa ba lần thử theo API hiện hành; tham số sleep có thể là số milliseconds hoặc callback/array. Có thể truyền callback quyết định lỗi nào retry. `RequestException` có thể được ném sau khi hết retry; lỗi connection vẫn có thể ném dù tắt throw của retry.

Trước khi bật retry:

1. Xác định method/operation có idempotent không; POST charge cần cùng provider idempotency key ổn định qua các attempt.
2. Phân biệt lỗi transient (429/5xx/connection) với permanent (validation/authorization).
3. Giới hạn tổng deadline: timeout mỗi attempt × attempts + backoff phải nhỏ hơn deadline của request/job.
4. Xử lý `Retry-After`/rate limit nếu provider yêu cầu; thêm jitter/backoff phù hợp.
5. Ghi metric attempts/status/latency nhưng không log token, body nhạy cảm hoặc full URL có credential.

Không retry không điều kiện trong `Http::retry` nếu action không có idempotency semantics.

## Khi dùng

Dùng ở adapter boundary khi exception là contract thuận tiện cho service; catch tại nơi có thể map 401/404/429/5xx khác nhau. Nếu lỗi validation là kết quả bình thường, kiểm tra status thay vì throw rồi nuốt exception.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Middleware policy theo phạm vi / Retry có ý nghĩa nghiệp vụ**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
