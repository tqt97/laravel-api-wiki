---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-integer
title: integer()
summary: "Tra cứu integer(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, integer, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models]
updated: 2026-12-02
---
# integer()

## Bản chất

`integer()` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **Bảng tổng quan API / Resolve model và parse input trong Form Request**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$perPage = $request->integer('per_page', 20, strict: true);

// Input per_page="abc" với strict=true.
// Output: 20; chuỗi sai kiểu không được coi là integer hợp lệ.
```

**Bản chất.** `integer()` đọc input và trả integer đã parse hoặc default khi strict mode không chấp nhận giá trị. Nó chỉ xử lý kiểu tại request boundary, không chạy rule range, required, authorization hay business validation.

**Khi dùng.** Dùng để chuẩn hóa option tùy chọn trước khi truyền vào query/paginator. Dùng Validator/Form Request cho `per_page` phải nằm trong 1–100 hoặc field bắt buộc phải xuất hiện.

> [!WARNING]
> `integer()` không chống input xấu: `0`, số âm và giá trị quá lớn vẫn có thể là integer hợp lệ về mặt kiểu. Test riêng type error, boundary range và missing field.

## Khi dùng

Dùng để chuẩn hóa option tùy chọn trước khi truyền vào query/paginator. Dùng Validator/Form Request cho `per_page` phải nằm trong 1–100 hoặc field bắt buộc phải xuất hiện.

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
