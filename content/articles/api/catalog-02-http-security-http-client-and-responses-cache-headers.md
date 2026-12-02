---
id: catalog-02-http-security-http-client-and-responses-cache-headers
title: cache.headers
summary: "Tra cứu cache.headers: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, cache-headers]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# cache.headers

## Bản chất

`cache.headers` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **API cards cho response contract / Cache policy và ETag cho response**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Route::middleware('cache.headers:public;max_age=30;s_maxage=300;stale_while_revalidate=600;etag')
    ->group(function (): void {
        Route::get('/legal/privacy', PrivacyController::class);
        Route::get('/legal/terms', TermsController::class);
    });
// Output: route group nhận Cache-Control/ETag; chỉ representation công khai được phép dùng public cache.
```

**Bản chất.** `cache.headers` và `etag` điều khiển cache validator cùng phạm vi cache của response; ETag giúp client/cache kiểm tra phiên bản, nhưng không làm response phụ thuộc user trở thành an toàn để public-cache.

**Khi dùng.** Dùng cho representation công khai, ít thay đổi và có semantics invalidation rõ. Response chứa cookie, Authorization, tenant hoặc dữ liệu cá nhân phải dùng private/no-store hoặc `Vary`/invalidation được thiết kế và kiểm chứng end-to-end.

> [!WARNING]
> Test request đầu tiên, request có `If-None-Match` nhận đúng `304`, và hai tenant gửi cùng URL không dùng chung body/tag. `public` chỉ phù hợp representation không chứa session/tenant/token; config middleware chưa chứng minh CDN thực sự cache an toàn.

`etag` tạo validator từ nội dung response; Cache-Control vẫn phải khớp độ nhạy và cách thay đổi dữ liệu. Không gắn `public`/shared cache cho response phụ thuộc user, tenant, cookie hoặc Authorization header nếu chưa thiết kế `private`/`Vary`/invalidation chính xác. Không đặt cache middleware công khai lên route token, profile riêng, HTML có session hoặc streamed response chỉ vì muốn giảm tải; với dữ liệu nhạy cảm cân nhắc `private, no-store` theo threat model.

Với `streamDownload()`/`streamJson()`, lỗi xảy ra sau khi headers hoặc bytes đã gửi không thể đổi thành response JSON lỗi mới; thiết kế format có thể phát hiện partial output (NDJSON/event stream khi phù hợp), logging/cancellation và timeout cho consumer. Nginx/CDN/compression middleware có thể buffer output, nên xác minh cấu hình end-to-end thay vì suy ra streaming chỉ từ API Laravel.

## Khi dùng

Dùng cho representation công khai, ít thay đổi và có semantics invalidation rõ. Response chứa cookie, Authorization, tenant hoặc dữ liệu cá nhân phải dùng private/no-store hoặc `Vary`/invalidation được thiết kế và kiểm chứng end-to-end.

## Khi không dùng

> [!WARNING] > Test request đầu tiên, request có `If-None-Match` nhận đúng `304`, và hai tenant gửi cùng URL không dùng chung body/tag.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **API cards cho response contract / Cache policy và ETag cho response**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
