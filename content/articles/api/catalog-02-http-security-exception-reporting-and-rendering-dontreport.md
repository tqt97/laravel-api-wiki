---
id: catalog-02-http-security-exception-reporting-and-rendering-dontreport
title: dontReport()
summary: "Tra cứu dontReport(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/exception-reporting-and-rendering.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, dontreport]
related: [catalog-02-http-security-exception-reporting-and-rendering-report-e, catalog-02-http-security-exception-reporting-and-rendering-abort-404, catalog-02-http-security-exception-reporting-and-rendering-dontreportduplicates]
updated: 2026-12-02
---
# dontReport()

## Bản chất

`dontReport()` là API được tách riêng từ bài **Exception reporting, rendering và HTTP error contract**. Context nguồn: **Cấu hình callbacks trong Laravel 13 / `dontReport`, throttling và chống log storm**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$exceptions->dontReport([ExpectedClientInputException::class]);
// Output: exception type này không đi vào reporter mặc định nhưng vẫn có thể được render thành 4xx.
```

**Bản chất.** `dontReport()` lọc exception type khỏi reporting pipeline, không biến exception thành success và không ngăn handler render response. Nếu exception có side effect audit riêng, side effect đó vẫn phải được thực hiện ở boundary phù hợp.

**Khi dùng.** Dùng cho lỗi client dự kiến hoặc exception noise không mang giá trị alert. Không dùng cho authorization/payment/data-integrity failure nếu đội vận hành cần biết; hãy phân biệt “không report” với “không xử lý”.

> [!WARNING]
> Test cả hai đường: reporter không nhận exception nhưng HTTP response vẫn giữ status/error contract. Đừng đưa toàn bộ `HttpException` vào `dontReport()` chỉ để làm dashboard sạch.

## Khi dùng

Dùng cho lỗi client dự kiến hoặc exception noise không mang giá trị alert. Không dùng cho authorization/payment/data-integrity failure nếu đội vận hành cần biết; hãy phân biệt “không report” với “không xử lý”.

## Khi không dùng

Đừng đưa toàn bộ `HttpException` vào `dontReport()` chỉ để làm dashboard sạch.

## API liên quan

- [report($e)](./catalog-02-http-security-exception-reporting-and-rendering-report-e)
- [abort(404)](./catalog-02-http-security-exception-reporting-and-rendering-abort-404)
- [dontReportDuplicates()](./catalog-02-http-security-exception-reporting-and-rendering-dontreportduplicates)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/exception-reporting-and-rendering.md`.
- Bài nguồn: **Exception reporting, rendering và HTTP error contract**; context: **Cấu hình callbacks trong Laravel 13 / `dontReport`, throttling và chống log storm**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
