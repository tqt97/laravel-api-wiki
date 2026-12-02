---
id: catalog-02-http-security-exception-reporting-and-rendering-render
title: render()
summary: "Tra cứu render(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/exception-reporting-and-rendering.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, render]
related: [catalog-02-http-security-exception-reporting-and-rendering-report-e, catalog-02-http-security-exception-reporting-and-rendering-abort-404, catalog-02-http-security-exception-reporting-and-rendering-dontreport]
updated: 2026-12-02
---
# render()

## Bản chất

`render()` là API được tách riêng từ bài **Exception reporting, rendering và HTTP error contract**. Context nguồn: **`dontReport`, throttling và chống log storm / Custom render, status và JSON negotiation**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
->withExceptions(function (Exceptions $exceptions): void {
    $exceptions->render(function (PaymentProviderUnavailable $e, Request $request) {
        if ($request->expectsJson()) {
            return response()->json([
                'message' => 'Dịch vụ thanh toán tạm thời không khả dụng.',
                'code' => 'payment_provider_unavailable',
            ], 503);
        }

        return response()->view('errors.payment-unavailable', status: 503);
    });
})
// Output: exception đúng type nhận JSON 503 hoặc HTML 503 tùy request negotiation.
```

**Bản chất.** `render()` map exception type sang `Response` ở exception handler; nếu callback trả response, nó thay default renderer cho type đó. Nếu callback không xử lý, Laravel tiếp tục renderer mặc định.

**Khi dùng.** Dùng để giữ error envelope ổn định theo domain exception và content negotiation. Chỉ map exception type cụ thể; lỗi bất ngờ nên đi qua default handler để không che root cause hoặc biến thành status sai.

> [!NOTE]
> Test JSON/HTML, exception subclass, callback trả `null` và status `503`/`4xx`. Không trả `$e->getMessage()`, stack trace hoặc raw provider body ra production.

Renderer trả `Response` thì thay default response cho type khớp; không trả value để Laravel default renderer xử lý tiếp. Không đưa `$e->getMessage()`, SQL, provider body, stack trace hay secret vào public response. JSON response nên có code ổn định để client xử lý; HTML error page không nên lộ debug khi production.

`shouldRenderJsonWhen()` định nghĩa content negotiation của exception handler; không thay API response normal paths. Test request với `Accept: application/json`, route prefix và browser navigation để tránh API trả HTML hoặc web trả JSON bất ngờ.

## Khi dùng

Dùng để giữ error envelope ổn định theo domain exception và content negotiation. Chỉ map exception type cụ thể; lỗi bất ngờ nên đi qua default handler để không che root cause hoặc biến thành status sai.

## Khi không dùng

JSON response nên có code ổn định để client xử lý; HTML error page không nên lộ debug khi production. Test request với `Accept: application/json`, route prefix và browser navigation để tránh API trả HTML hoặc web trả JSON bất ngờ.

## API liên quan

- [report($e)](./catalog-02-http-security-exception-reporting-and-rendering-report-e)
- [abort(404)](./catalog-02-http-security-exception-reporting-and-rendering-abort-404)
- [dontReport()](./catalog-02-http-security-exception-reporting-and-rendering-dontreport)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/exception-reporting-and-rendering.md`.
- Bài nguồn: **Exception reporting, rendering và HTTP error contract**; context: **`dontReport`, throttling và chống log storm / Custom render, status và JSON negotiation**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
