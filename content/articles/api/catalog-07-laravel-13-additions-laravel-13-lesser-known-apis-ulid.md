---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-ulid
title: ulid()
summary: "Tra cứu ulid(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, ulid, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models]
updated: 2026-12-02
---
# ulid()

## Bản chất

`ulid()` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **Bảng tổng quan API / Resolve model và parse input trong Form Request**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$jobId = $request->ulid('job_id');

// Input job_id có format ULID hợp lệ.
// Output: ULID đã parse; thứ tự/độ tồn tại của job vẫn do storage và policy quyết định.
```

**Bản chất.** `ulid()` parse identifier theo format ULID, tách validation shape khỏi việc resolve model. Đặc tính sortable của ULID không tự tạo ordering query đúng hoặc authorization.

**Khi dùng.** Dùng cho public identifier hoặc job/resource key khi domain đã chọn ULID. Luôn áp dụng lookup có scope và kiểm tra quyền sau parse.

> [!NOTE]
> Test malformed value, casing/normalization theo contract và ULID hợp lệ nhưng không tồn tại. Không dùng tính sortable của ULID thay cho `ORDER BY` hoặc consistency policy.

## Khi dùng

Dùng cho public identifier hoặc job/resource key khi domain đã chọn ULID. Luôn áp dụng lookup có scope và kiểm tra quyền sau parse.

## Khi không dùng

Không dùng tính sortable của ULID thay cho `ORDER BY` hoặc consistency policy.

## API liên quan

- [model()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model)
- [modelOrFail()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail)
- [models()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md`.
- Bài nguồn: **Các API Laravel 13 ít được chú ý**; context: **Bảng tổng quan API / Resolve model và parse input trong Form Request**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
