---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-enum
title: enum()
summary: "Tra cứu enum(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, enum, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models]
updated: 2026-12-02
---
# enum()

## Bản chất

`enum()` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **Bảng tổng quan API / Resolve model và parse input trong Form Request**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$sort = $request->enum('sort', SortOrder::class, SortOrder::Newest);

// Input sort="oldest".
// Output: một SortOrder enum; giá trị không thuộc enum dùng default đã khai báo.
```

**Bản chất.** `enum()` parse một input thành một case của backed enum và có thể trả default khi không resolve được. Nó không kiểm tra quyền, trạng thái nghiệp vụ hoặc record liên quan.

**Khi dùng.** Dùng cho một lựa chọn hữu hạn như sort direction hoặc workflow mode. Nếu giá trị bắt buộc phải hợp lệ, validate trước hoặc reject default để không biến input sai thành hành vi mặc định.

> [!WARNING]
> Khi kiểm tra, enum case hợp lệ tạo đúng case; input sai, missing và default phải có outcome được phân biệt. Không dùng default để che lỗi client ở endpoint yêu cầu lựa chọn bắt buộc.

## Khi dùng

Dùng cho một lựa chọn hữu hạn như sort direction hoặc workflow mode. Nếu giá trị bắt buộc phải hợp lệ, validate trước hoặc reject default để không biến input sai thành hành vi mặc định.

## Khi không dùng

Không dùng default để che lỗi client ở endpoint yêu cầu lựa chọn bắt buộc.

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
