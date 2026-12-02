---
id: catalog-02-http-security-exception-reporting-and-rendering-abort-404
title: abort(404)
summary: "Tra cứu abort(404): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/exception-reporting-and-rendering.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, abort-404]
related: [catalog-02-http-security-exception-reporting-and-rendering-report-e, catalog-02-http-security-exception-reporting-and-rendering-dontreport, catalog-02-http-security-exception-reporting-and-rendering-dontreportduplicates]
updated: 2026-12-02
---
# abort(404)

## Bản chất

`abort(404)` là API được tách riêng từ bài **Exception reporting, rendering và HTTP error contract**. Context nguồn: **Bảng tổng quan API / Report và render là hai việc khác nhau**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
abort(404, 'Invoice not found.');

// Output: Laravel ném HTTP exception và dừng flow; renderer chọn HTML/JSON.
```

**Bản chất.** `abort()` là shortcut cho HTTP exception đã biết, thường dùng cho 404/403/401. Status và message được chuyển tới exception handler; nó không tự thực hiện query, policy hay audit.

**Khi dùng.** Dùng ở request boundary khi lỗi đã có semantics HTTP rõ. Với quyền trên model, ưu tiên Policy/Gate; với lỗi domain bất ngờ, để exception type đi qua handler thay vì biến thành 404 tùy tiện.

> [!NOTE]
> `abort()` phù hợp khi status đã là một phần của contract, như resource missing sau scope query. Không dùng để bắt mọi `Throwable` thành 404; test HTML/JSON negotiation và bảo đảm policy vẫn là nơi quyết định 403.

| API | Trách nhiệm | Kết quả |
| --- | --- | --- |
| Report | Ghi log/gửi error tracker/đính kèm context | Exception được quan sát; request vẫn tiếp tục throw/được render |
| Render | Chuyển exception thành HTTP/console response | Client nhận status/body phù hợp |
| `report($e)` | Báo exception thủ công rồi tiếp tục | Không tự xử lý lỗi; caller phải quyết định return/throw |
| `abort(404)` | Ném HTTP exception có status | Handler render theo HTML/JSON negotiation |

Đừng `report($e)` rồi trả success nếu caller tưởng thao tác đã hoàn tất; đừng custom render mọi `Throwable` thành 200/500 JSON thiếu phân loại. Preserve status và error contract theo exception type.

## Khi dùng

Dùng ở request boundary khi lỗi đã có semantics HTTP rõ. Với quyền trên model, ưu tiên Policy/Gate; với lỗi domain bất ngờ, để exception type đi qua handler thay vì biến thành 404 tùy tiện.

## Khi không dùng

Không dùng để bắt mọi `Throwable` thành 404; test HTML/JSON negotiation và bảo đảm policy vẫn là nơi quyết định 403. | API | Trách nhiệm | Kết quả | | --- | --- | --- | | Report | Ghi log/gửi error tracker/đính kèm context | Exception được quan sát; request vẫn tiếp tục throw/được render | | Render | Chuyển exception thành HTTP/console response | Client nhận status/body phù hợp | | `report($e)` | Báo exception thủ công rồi tiếp tục | Không tự xử lý lỗi; caller phải quyết định return/throw | | `abort(404)` | Ném HTTP exception có status | Handler render theo HTML/JSON negotiation | Đừng `report($e)` rồi trả success nếu caller tưởng thao tác đã hoàn tất; đừng custom render mọi `Throwable` thành 200/500 JSON thiếu phân loại.

## API liên quan

- [report($e)](./catalog-02-http-security-exception-reporting-and-rendering-report-e)
- [dontReport()](./catalog-02-http-security-exception-reporting-and-rendering-dontreport)
- [dontReportDuplicates()](./catalog-02-http-security-exception-reporting-and-rendering-dontreportduplicates)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/exception-reporting-and-rendering.md`.
- Bài nguồn: **Exception reporting, rendering và HTTP error contract**; context: **Bảng tổng quan API / Report và render là hai việc khác nhau**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
