---
id: catalog-02-http-security-http-client-and-responses-throwunlessstatus
title: throwUnlessStatus(...)
summary: "Tra cứu throwUnlessStatus(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, throwunlessstatus]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# throwUnlessStatus(...)

## Bản chất

`throwUnlessStatus(...)` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Phân loại failure trước khi map sang domain / Đọc `Illuminate\Http\Client\Response`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use IlluminateHttpClientResponse;
use IlluminateSupportFacadesHttp;

$response = Http::get($endpoint)
    ->throwIf(fn (Response $response) => $response->status() === 429)
    ->onError(function (Response $response): void {
        reportProviderFailure($response->status());
    });

if ($response->failed()) {
    throw $response->toException();
}
// Output: callback chỉ chạy theo failure condition; toException() tạo RequestException giữ response để caller map tiếp.
```

**Bản chất.** `throwIf()` ném theo điều kiện, `throwUnlessStatus()` ném nếu status không thuộc allowlist, `onError()` chạy side effect khi response failed nhưng vẫn trả response, còn `toException()` tạo exception từ response để caller chủ động throw. Chúng không xử lý `ConnectionException` khi chưa có HTTP response.

**Khi dùng.** Dùng `throwUnlessStatus()` cho contract status hẹp, `throwIf()` cho policy như 429, `onError()` cho metric nhẹ và `toException()` ở adapter boundary cần exception thống nhất. Không đặt payment/retry/mutation vào `onError()` nếu callback có thể chạy nhiều lần.

> [!WARNING]
> Test status khớp/không khớp, callback chạy đúng số lần, response 4xx/5xx và connection timeout. Redact body trước `report`, giữ nguyên status để domain mapper phân biệt 401/404/409/429/5xx; đừng biến callback “đã ghi log” thành bằng chứng request đã thành công.

| 429 | `status()`, `header('Retry-After')` | Tôn trọng quota/backoff; giới hạn deadline tổng |
| 5xx | `serverError()` | Retry chỉ với operation idempotent; ghi metric provider |
| DNS/connect/timeout | `ConnectionException` | Không có Response; phân loại network failure riêng |

```php
try {
    $data = $response->throw()->json();
} catch (\Illuminate\Http\Client\RequestException $exception) {
    // Có Response; map status/body đã sanitize sang lỗi nội bộ.
    reportProviderFailure($exception->response->status());
} catch (\Illuminate\Http\Client\ConnectionException $exception) {
    // Không có HTTP response; đây là lỗi transport.
    reportProviderTimeout();
}
// Output: HTTP error có response được map khác transport timeout không có response; không retry mù cả hai loại.
```

Giữ response body đầy đủ trong log có thể làm lộ dữ liệu nhạy cảm; chỉ giữ status, correlation ID và fingerprint đã lọc.

## Khi dùng

Dùng `throwUnlessStatus()` cho contract status hẹp, `throwIf()` cho policy như 429, `onError()` cho metric nhẹ và `toException()` ở adapter boundary cần exception thống nhất. Không đặt payment/retry/mutation vào `onError()` nếu callback có thể chạy nhiều lần.

## Khi không dùng

Redact body trước `report`, giữ nguyên status để domain mapper phân biệt 401/404/409/429/5xx; đừng biến callback “đã ghi log” thành bằng chứng request đã thành công.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Phân loại failure trước khi map sang domain / Đọc `Illuminate\Http\Client\Response`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
