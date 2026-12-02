---
id: catalog-02-http-security-http-client-and-responses-connecttimeout-seconds
title: connectTimeout($seconds)
summary: "Tra cứu connectTimeout($seconds): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, connecttimeout-seconds]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# connectTimeout($seconds)

## Bản chất

`connectTimeout($seconds)` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Bảng tổng quan API / Outgoing HTTP: xây `PendingRequest`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = Http::connectTimeout(1)->timeout(5)->get($endpoint);
// Output: connect fail nhanh trong 1 giây, còn tổng response budget là 5 giây.
```

**Bản chất.** `connectTimeout($seconds)` chỉ giới hạn giai đoạn mở kết nối; request có thể connect thành công nhưng vẫn treo khi đọc body, nên cần đặt cả `timeout()`.

**Khi dùng.** Dùng để fail nhanh khi DNS/TCP/TLS không thiết lập được; kết hợp timeout tổng.



> [!NOTE]
> Test DNS/TCP/TLS failure riêng với server connect được nhưng trả body chậm. `connectTimeout()` chỉ giới hạn handshake; đặt thêm `timeout()` để request không treo ở read phase và map `ConnectionException` theo deadline job.

| API | Object | Kết quả | Ghi chú |
| --- | --- | --- | --- |
| `Http::baseUrl($url)` | Facade/PendingRequest | Cấu hình base URL | Dùng adapter riêng theo provider; xác minh slash/path join |
| `acceptJson()` / `asJson()` | PendingRequest | Header Accept/Content-Type tương ứng | Accept là response mong muốn; content type mô tả body gửi đi |
| `withToken($token)` | PendingRequest | Authorization Bearer header | Không log token; lấy từ secret store/credential provider |
| `withHeaders($headers)` | PendingRequest | PendingRequest mới/cấu hình | Không chia sẻ credential giữa tenant/request |
| `timeout($seconds)` | PendingRequest | Giới hạn tổng chờ response | Timeout ném `ConnectionException`; chọn theo deadline nghiệp vụ |
| `connectTimeout($seconds)` | PendingRequest | Giới hạn bắt tay kết nối | Khác timeout tổng; cần cân nhắc proxy/DNS |
| `retry($times, $sleep, $when, $throw)` | PendingRequest | Response hoặc exception sau retry | POST không an toàn có thể bị lặp; chỉ retry khi idempotent/key phù hợp |
| `withOptions($options)` | PendingRequest | Truyền Guzzle options | Coupling tới transport; whitelist options, không để client tự cấu hình tùy ý |
| `withBody($body, $contentType)` | PendingRequest | Gửi raw body | Dùng cho protocol cụ thể; tự đảm bảo encoding/content type |
| `attach($name, $contents, $filename, $headers)` | PendingRequest | Multipart upload | Ưu tiên stream file lớn; đóng stream đúng vòng đời |
| `withUrlParameters($params)` / `withQueryParameters($params)` | PendingRequest | Mở rộng URI template/thêm query parameters | Chỉ nhận host/path từ cấu hình tin cậy; allowlist identifier động |
| `withRequestMiddleware()` / `withResponseMiddleware()` | PendingRequest | Middleware Guzzle theo request | Middleware nhận PSR-7 object; giữ side effect nhỏ và thứ tự rõ |
| `globalOptions()` / global middleware | HTTP Factory | Mặc định cho mọi outbound request | Đăng ký lúc boot; tránh gắn token/tenant mutable toàn cục |
| `Http::macro()` | HTTP Factory | Tạo builder theo provider | Chỉ gom cấu hình lặp; không giấu retry/idempotency policy quan trọng |
| `pool($callback, concurrency: n)` | Facade | Mảng responses/connection exceptions | Concurrent outbound calls; pool không chain được các cấu hình PendingRequest chung |
| `batch($callback)` (Laravel 13) | Facade → Batch | Results + callback theo vòng đời | Hợp với fan-out cần progress/failure/completion hooks; gọi `send()` một lần |

## Khi dùng

Dùng để fail nhanh khi DNS/TCP/TLS không thiết lập được; kết hợp timeout tổng.

## Khi không dùng

| API | Object | Kết quả | Ghi chú | | --- | --- | --- | --- | | `Http::baseUrl($url)` | Facade/PendingRequest | Cấu hình base URL | Dùng adapter riêng theo provider; xác minh slash/path join | | `acceptJson()` / `asJson()` | PendingRequest | Header Accept/Content-Type tương ứng | Accept là response mong muốn; content type mô tả body gửi đi | | `withToken($token)` | PendingRequest | Authorization Bearer header | Không log token; lấy từ secret store/credential provider | | `withHeaders($headers)` | PendingRequest | PendingRequest mới/cấu hình | Không chia sẻ credential giữa tenant/request | | `timeout($seconds)` | PendingRequest | Giới hạn tổng chờ response | Timeout ném `ConnectionException`; chọn theo deadline nghiệp vụ | | `connectTimeout($seconds)` | PendingRequest | Giới hạn bắt tay kết nối | Khác timeout tổng; cần cân nhắc proxy/DNS | | `retry($times, $sleep, $when, $throw)` | PendingRequest | Response hoặc exception sau retry | POST không an toàn có thể bị lặp; chỉ retry khi idempotent/key phù hợp | | `withOptions($options)` | PendingRequest | Truyền Guzzle options | Coupling tới transport; whitelist options, không để client tự cấu hình tùy ý | | `withBody($body, $contentType)` | PendingRequest | Gửi raw body | Dùng cho protocol cụ thể; tự đảm bảo encoding/content type | | `attach($name, $contents, $filename, $headers)` | PendingRequest | Multipart upload | Ưu tiên stream file lớn; đóng stream đúng vòng đời | | `withUrlParameters($params)` / `withQueryParameters($params)` | PendingRequest | Mở rộng URI template/thêm query parameters | Chỉ nhận host/path từ cấu hình tin cậy; allowlist identifier động | | `withRequestMiddleware()` / `withResponseMiddleware()` | PendingRequest | Middleware Guzzle theo request | Middleware nhận PSR-7 object; giữ side effect nhỏ và thứ tự rõ | | `globalOptions()` / global middleware | HTTP Factory | Mặc định cho mọi outbound request | Đăng ký lúc boot; tránh gắn token/tenant mutable toàn cục | | `Http::macro()` | HTTP Factory | Tạo builder theo provider | Chỉ gom cấu hình lặp; không giấu retry/idempotency policy quan trọng | | `pool($callback, concurrency: n)` | Facade | Mảng responses/connection exceptions | Concurrent outbound calls; pool không chain được các cấu hình PendingRequest chung | | `batch($callback)` (Laravel 13) | Facade → Batch | Results + callback theo vòng đời | Hợp với fan-out cần progress/failure/completion hooks; gọi `send()` một lần |

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Bảng tổng quan API / Outgoing HTTP: xây `PendingRequest`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
