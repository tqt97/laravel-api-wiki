---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-enums
title: enums()
summary: "Tra cứu enums(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, enums, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models]
updated: 2026-12-02
---
# enums()

## Bản chất

`enums()` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **Bảng tổng quan API / Resolve model và parse input trong Form Request**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$statuses = $request->enums('status', OrderStatus::class, default: []);

// Input status=["paid", "pending"];
// Output: danh sách OrderStatus đã parse; một phần tử sai phải theo policy reject/partial rõ ràng.
```

**Bản chất.** `enums()` parse một danh sách input thành nhiều enum case. Đây là list boundary nên cần kiểm soát kiểu array, số phần tử, duplicate và semantics khi một phần tử không hợp lệ.

**Khi dùng.** Dùng cho filter nhiều trạng thái hoặc bulk command có allowlist enum. Không dùng default `[]` nếu thiếu hoặc sai input phải trả validation error.

> [!NOTE]
> Test list rỗng, duplicate, phần tử malformed và input không phải array. Với filter public, nên reject toàn bộ request bằng lỗi validation khi một phần tử sai; không âm thầm bỏ phần tử lỗi vì caller sẽ tưởng mọi trạng thái đã được áp dụng.

## Khi dùng

Dùng cho filter nhiều trạng thái hoặc bulk command có allowlist enum. Không dùng default `[]` nếu thiếu hoặc sai input phải trả validation error.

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
