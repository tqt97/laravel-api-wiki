---
id: catalog-02-http-security-exception-reporting-and-rendering-throttle
title: throttle()
summary: "Tra cứu throttle(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/exception-reporting-and-rendering.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, throttle]
related: [catalog-02-http-security-exception-reporting-and-rendering-report-e, catalog-02-http-security-exception-reporting-and-rendering-abort-404, catalog-02-http-security-exception-reporting-and-rendering-dontreport]
updated: 2026-12-02
---
# throttle()

## Bản chất

`throttle()` là API được tách riêng từ bài **Exception reporting, rendering và HTTP error contract**. Context nguồn: **Cấu hình callbacks trong Laravel 13 / `dontReport`, throttling và chống log storm**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$exceptions->throttle(fn (Throwable $e) => Lottery::odds(1, 100));
// Output: chỉ một phần exception được gửi reporter; response handling vẫn diễn ra đầy đủ.
```

**Bản chất.** `throttle()` quyết định tần suất exception được report, thường bằng sampling/lottery; nó giảm noise và chi phí nhưng làm mất một phần event khỏi reporter.

**Khi dùng.** Dùng cho lỗi lặp có volume cao sau khi đã có metric tổng hợp hoặc counter đáng tin. Giữ tỷ lệ 100% cho lỗi bảo mật, mất dữ liệu, payment hoặc alert cần forensic; sampling không phù hợp audit.

> [!WARNING]
> Sampling không được làm mất tín hiệu cần paging. Test tỷ lệ thực tế, behavior nhiều node và đảm bảo metric/count vẫn ghi nhận toàn bộ occurrence nếu reporter chỉ nhận sample.

- `dontReport`: không gửi exception vào reporter mặc định; exception vẫn có thể được render. Không dùng cho lỗi cần alert/audit.
- `dontReportDuplicates`: giảm report lặp cùng instance, không phải dedup theo message/request.
- `throttle`: sampling/report throttling giảm noise và chi phí; không được dùng làm durable alert hoặc audit record.
- Exception có thể định nghĩa `report()`/`render()` riêng; return semantics cần rõ để default handler tiếp tục khi phù hợp.

Exception từ validation/auth/not-found thường là flow bình thường của HTTP, không nhất thiết phải gửi như lỗi production. Phân biệt error budget, expected client error và defect nội bộ.

## Khi dùng

Dùng cho lỗi lặp có volume cao sau khi đã có metric tổng hợp hoặc counter đáng tin. Giữ tỷ lệ 100% cho lỗi bảo mật, mất dữ liệu, payment hoặc alert cần forensic; sampling không phù hợp audit.

## Khi không dùng

Không dùng cho lỗi cần alert/audit.

## API liên quan

- [report($e)](./catalog-02-http-security-exception-reporting-and-rendering-report-e)
- [abort(404)](./catalog-02-http-security-exception-reporting-and-rendering-abort-404)
- [dontReport()](./catalog-02-http-security-exception-reporting-and-rendering-dontreport)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/exception-reporting-and-rendering.md`.
- Bài nguồn: **Exception reporting, rendering và HTTP error contract**; context: **Cấu hình callbacks trong Laravel 13 / `dontReport`, throttling và chống log storm**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
