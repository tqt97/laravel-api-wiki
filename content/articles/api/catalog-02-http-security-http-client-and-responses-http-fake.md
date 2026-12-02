---
id: catalog-02-http-security-http-client-and-responses-http-fake
title: Http::fake()
summary: "Tra cứu Http::fake(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, http-fake]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# Http::fake()

## Bản chất

`Http::fake()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Pooled/concurrent requests / `Http::fake()` và chặn network ngoài ý muốn**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Http::fake([
    'billing.example.test/*' => Http::response(
        ['data' => ['id' => 'ch_1']],
        201,
        ['X-Request-Id' => 'fake-1'],
    ),
]);

$response = Http::withHeaders(['Idempotency-Key' => 'op-42'])
    ->post('https://billing.example.test/charges', ['amount' => 500]);

Http::assertSent(fn (\Illuminate\Http\Client\Request $request): bool =>
    $request->method() === 'POST'
    && $request->url() === 'https://billing.example.test/charges'
    && $request['amount'] === 500
    && $request->header('Idempotency-Key') === ['op-42']
);
// Output: transport thật được thay bằng fake; request shape và response 201 đều được kiểm soát.
```

**Bản chất.** `Http::fake()` thay transport thật bằng fake response; pattern không match có thể thành stray request nếu không bật `preventStrayRequests()`.

**Khi dùng.** Dùng trong test để assert URL, method, header, body, số lần gọi và failure mapping; không chỉ assert response giả.

> [!NOTE]
> Fake response đúng không chứng minh integration đúng: vẫn cần test contract/provider sandbox cho serialization, auth header, timeout và retry.

## Khi dùng

Dùng trong test để assert URL, method, header, body, số lần gọi và failure mapping; không chỉ assert response giả.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Pooled/concurrent requests / `Http::fake()` và chặn network ngoài ý muốn**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
