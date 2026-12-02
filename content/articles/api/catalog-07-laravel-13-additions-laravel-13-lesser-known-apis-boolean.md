---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-boolean
title: boolean()
summary: "Tra cứu boolean(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, boolean, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models]
updated: 2026-12-02
---
# boolean()

## Bản chất

`boolean()` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **Bảng tổng quan API / Resolve model và parse input trong Form Request**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$archived = $request->boolean('archived', default: false, strict: true);

// Input archived="unknown" với strict=true.
// Output: false; giá trị không hợp lệ không được coi là lựa chọn bật cờ.
```

**Bản chất.** `boolean()` chuẩn hóa input thành true/false theo các giá trị boolean mà accessor hỗ trợ, hoặc trả default. Nó không chứng minh field đã xuất hiện và không thay validation của domain.

**Khi dùng.** Dùng cho option như filter/toggle tùy chọn sau khi đã quyết định rõ semantics của missing, false và invalid. Với flag bắt buộc, dùng validation để phân biệt thiếu field với giá trị false.

> [!NOTE]
> Test riêng `false`, `0`, `off`, chuỗi không hợp lệ và missing input theo contract ứng dụng. Không dùng truthiness của PHP để thay semantics parse của accessor.

## Khi dùng

Dùng cho option như filter/toggle tùy chọn sau khi đã quyết định rõ semantics của missing, false và invalid. Với flag bắt buộc, dùng validation để phân biệt thiếu field với giá trị false.

## Khi không dùng

Không dùng truthiness của PHP để thay semantics parse của accessor.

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
