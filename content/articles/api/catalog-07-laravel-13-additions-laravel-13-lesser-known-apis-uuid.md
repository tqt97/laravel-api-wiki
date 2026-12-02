---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-uuid
title: uuid()
summary: "Tra cứu uuid(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, uuid, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models]
updated: 2026-12-02
---
# uuid()

## Bản chất

`uuid()` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **Bảng tổng quan API / Resolve model và parse input trong Form Request**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$requestId = $request->uuid('request_id');

// Input request_id="not-a-uuid".
// Output: null/default theo accessor; parse thành công vẫn không cấp quyền truy cập resource.
```

**Bản chất.** `uuid()` parse input theo định dạng UUID và trả value đã chuẩn hóa hoặc fallback. Nó chỉ xác nhận shape/format ở request boundary, không kiểm tra UUID có tồn tại hay thuộc tenant nào.

**Khi dùng.** Dùng khi downstream cần UUID object/string có contract rõ. Kết hợp validation và tenant-scoped lookup trước khi dùng làm khóa resource.

> [!WARNING]
> UUID hợp lệ nhưng không thuộc tenant vẫn phải bị reject ở lookup/authorization. Không coi parse thành công là bằng chứng resource tồn tại hoặc caller có quyền.

## Khi dùng

Dùng khi downstream cần UUID object/string có contract rõ. Kết hợp validation và tenant-scoped lookup trước khi dùng làm khóa resource.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
