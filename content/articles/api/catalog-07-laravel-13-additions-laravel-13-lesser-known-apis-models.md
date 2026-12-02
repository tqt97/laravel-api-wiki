---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models
title: models()
summary: "Tra cứu models(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, models, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-integer]
updated: 2026-12-02
---
# models()

## Bản chất

`models()` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **Bảng tổng quan API / Resolve model và parse input trong Form Request**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$projects = $request->models(
    'project_ids',
    Project::class,
    fn (Builder $query) => $query->where('tenant_id', $request->user()->tenant_id),
);

$foundIds = $projects->modelKeys();
// Input [10, 12, 99], trong đó 99 ngoài tenant.
// Output: Eloquent Collection chứa model resolve được; không tự báo lỗi partial result.
```

**Bản chất.** `models()` là batch lookup cho nhiều identifier và trả collection model. Tập kết quả không mặc nhiên giữ thứ tự input và không phải phép assert mọi identifier đều tồn tại.

**Khi dùng.** Dùng cho bulk read hoặc command cần tải nhiều model cùng loại. Validate array, giới hạn kích thước, loại duplicate và định nghĩa rõ partial success trước khi gọi.

> [!NOTE]
> Nếu mọi ID bắt buộc, so sánh tập input với `modelKeys()` rồi trả lỗi cụ thể; nếu cần giữ thứ tự client, reorder theo input sau lookup. Policy vẫn phải áp dụng cho từng model hoặc tập model theo nghiệp vụ.

## Khi dùng

Dùng cho bulk read hoặc command cần tải nhiều model cùng loại. Validate array, giới hạn kích thước, loại duplicate và định nghĩa rõ partial success trước khi gọi.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [model()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model)
- [modelOrFail()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail)
- [integer()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-integer)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md`.
- Bài nguồn: **Các API Laravel 13 ít được chú ý**; context: **Bảng tổng quan API / Resolve model và parse input trong Form Request**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
