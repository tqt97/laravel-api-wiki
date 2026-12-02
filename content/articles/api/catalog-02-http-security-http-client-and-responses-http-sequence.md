---
id: catalog-02-http-security-http-client-and-responses-http-sequence
title: Http::sequence()
summary: "Tra cứu Http::sequence(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, http-sequence]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# Http::sequence()

## Bản chất

`Http::sequence()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **`Http::fake()` và chặn network ngoài ý muốn / Response sequence để mô phỏng retry**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Http::preventStrayRequests();
Http::fake([
    'billing.example.test/*' => Http::sequence()
        ->push(['error' => 'temporary'], 503)
        ->push(['data' => ['id' => 'ch_1']], 201),
]);

$response = Http::retry(2, 0)->post(
    'https://billing.example.test/charges',
    ['amount' => 500],
);

Http::assertSentCount(2);
// Output: attempt đầu trả 503, attempt sau trả 201; retry chỉ an toàn khi operation idempotent.
```

**Bản chất.** `Http::sequence()` ánh xạ fake response theo thứ tự từng attempt, giúp test retry deterministic; nó không chứng minh retry production đã đúng và cũng không tạo idempotency cho operation.

**Khi dùng.** Dùng để kiểm tra số lần thử, trạng thái chuyển từ transient sang terminal, request body/header ở từng attempt và hành vi khi sequence cạn. Chỉ retry mutation khi operation có idempotency key hoặc contract tương đương.

> [!NOTE]
> Luôn assert request của từng attempt và đặt giới hạn retry rõ ràng. Sequence hết response phải làm test fail, không được vô tình che một vòng retry vô hạn.

Dùng `Http::sequence()` để mô phỏng response theo thứ tự attempt. Nếu sequence hết response, test phải fail rõ; không dùng sequence để che việc production code retry vô hạn.

## Khi dùng

Dùng để kiểm tra số lần thử, trạng thái chuyển từ transient sang terminal, request body/header ở từng attempt và hành vi khi sequence cạn. Chỉ retry mutation khi operation có idempotency key hoặc contract tương đương.

## Khi không dùng

Nếu sequence hết response, test phải fail rõ; không dùng sequence để che việc production code retry vô hạn.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **`Http::fake()` và chặn network ngoài ý muốn / Response sequence để mô phỏng retry**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
