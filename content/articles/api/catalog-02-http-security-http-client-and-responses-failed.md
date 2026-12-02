---
id: catalog-02-http-security-http-client-and-responses-failed
title: failed()
summary: "Tra cứu failed(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, failed]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# failed()

## Bản chất

`failed()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Phân loại failure trước khi map sang domain / Đọc `Illuminate\Http\Client\Response`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$failed = $response->failed();

if ($failed) {
    $response->throw();
}

// Output: failed() true cho 4xx hoặc 5xx; throw() mới chuyển thành exception.
```

**Bản chất.** `failed()` là predicate tổng quát cho status 4xx/5xx. Nó khác `clientError()`/`serverError()` ở chỗ không cho biết nhóm lỗi để chọn retry hay map validation.

**Khi dùng.** Dùng cho guard tổng quát; sau đó phân nhánh 4xx/5xx hoặc gọi `throw()` ở boundary phù hợp. Không dùng `failed()` làm tín hiệu retry duy nhất vì 401/422 không nên retry.

> [!NOTE]
> `failed()` không bắt `ConnectionException` vì chưa có HTTP response. Tách 401/403/409/422/429 khỏi 5xx và transport failure trước khi chọn retry, dead-letter hoặc báo lỗi cho user.

## Khi dùng

Dùng cho guard tổng quát; sau đó phân nhánh 4xx/5xx hoặc gọi `throw()` ở boundary phù hợp. Không dùng `failed()` làm tín hiệu retry duy nhất vì 401/422 không nên retry.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
