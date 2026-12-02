---
id: catalog-02-http-security-exception-reporting-and-rendering-respond
title: respond()
summary: "Tra cứu respond(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/exception-reporting-and-rendering.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, respond]
related: [catalog-02-http-security-exception-reporting-and-rendering-report-e, catalog-02-http-security-exception-reporting-and-rendering-abort-404, catalog-02-http-security-exception-reporting-and-rendering-dontreport]
updated: 2026-12-02
---
# respond()

## Bản chất

`respond()` là API được tách riêng từ bài **Exception reporting, rendering và HTTP error contract**. Context nguồn: **Custom render, status và JSON negotiation / Final response hook và lỗi cần giữ status**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
->withExceptions(function (Exceptions $exceptions): void {
    $exceptions->respond(function (Response $response, Throwable $e, Request $request) {
        if ($request->is('api/*') && $response->status() >= 500) {
            return response()->json([
                'message' => 'Internal server error.',
                'request_id' => $request->attributes->get('request_id'),
            ], $response->status());
        }

        return $response;
    });
});

// Output: response đã render được chỉnh ở boundary chung, status vẫn được giữ.
```

**Bản chất.** `respond()` chạy sau khi Laravel đã chọn renderer, nên phù hợp để thêm JSON envelope/header chung hoặc redirect đặc biệt. Nó không phải nơi để report hoặc quyết định lại authorization.

**Khi dùng.** Giữ nguyên status code, content negotiation và redirect semantics; chỉ thay response khi điều kiện hẹp. Production không trả stack trace, exception message hoặc provider payload.

> [!NOTE]
> Test cùng một exception qua JSON, HTML, redirect và status `401`/`403`/`404`/`500`: hook phải giữ status/content negotiation sau khi thêm envelope hoặc header. Không dùng `respond()` để biến mọi lỗi thành `200`, vì client sẽ coi failure là thành công và retry/audit policy có thể bị sai.

`respond()` cho phép chỉnh response sau khi exception được render, hữu ích cho headers/redirect đặc biệt. Chỉ sửa status/body theo điều kiện chính xác; callback áp rộng có thể làm hỏng 404/403/422 và redirect semantics. Khi render view từ callback, truyền status rõ ràng.

| Tình huống | Phù hợp | Tránh |
| --- | --- | --- |
| Gắn context/đổi log level | `context`, `level` | Log toàn bộ request/session |
| Ẩn exception expected khỏi tracker | `dontReport`/`stop` | Nuốt lỗi rồi trả thành công giả |
| Lỗi provider có response cho client | `render` theo exception type | Trả raw provider message/body |
| API/browser khác error format | `shouldRenderJsonWhen` | Phụ thuộc `Accept` mơ hồ mà không test |
| Thay đổi response sau default render | `respond` | Ghi đè status cho mọi lỗi |

## Khi dùng

Giữ nguyên status code, content negotiation và redirect semantics; chỉ thay response khi điều kiện hẹp. Production không trả stack trace, exception message hoặc provider payload.

## Khi không dùng

Không dùng `respond()` để biến mọi lỗi thành `200`, vì client sẽ coi failure là thành công và retry/audit policy có thể bị sai. | Tình huống | Phù hợp | Tránh | | --- | --- | --- | | Gắn context/đổi log level | `context`, `level` | Log toàn bộ request/session | | Ẩn exception expected khỏi tracker | `dontReport`/`stop` | Nuốt lỗi rồi trả thành công giả | | Lỗi provider có response cho client | `render` theo exception type | Trả raw provider message/body | | API/browser khác error format | `shouldRenderJsonWhen` | Phụ thuộc `Accept` mơ hồ mà không test | | Thay đổi response sau default render | `respond` | Ghi đè status cho mọi lỗi |

## API liên quan

- [report($e)](./catalog-02-http-security-exception-reporting-and-rendering-report-e)
- [abort(404)](./catalog-02-http-security-exception-reporting-and-rendering-abort-404)
- [dontReport()](./catalog-02-http-security-exception-reporting-and-rendering-dontreport)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/exception-reporting-and-rendering.md`.
- Bài nguồn: **Exception reporting, rendering và HTTP error contract**; context: **Custom render, status và JSON negotiation / Final response hook và lỗi cần giữ status**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
