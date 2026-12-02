---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail
title: modelOrFail()
summary: "Tra cứu modelOrFail(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, modelorfail, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-integer]
updated: 2026-12-02
---
# modelOrFail()

## Bản chất

`modelOrFail()` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **Bảng tổng quan API / Resolve model và parse input trong Form Request**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$project = $request->modelOrFail(
    'project_id',
    Project::class,
    fn (Builder $query) => $query->where('tenant_id', $request->user()->tenant_id),
);

$this->authorize('view', $project);
// Output: Project hợp lệ; lookup không thành công ném ModelNotFoundException, thường được map thành HTTP 404.
```

**Bản chất.** `modelOrFail()` có pipeline lookup và scope như `model()`, nhưng biến miss thành exception. Nó giúp controller không phải mở nhánh `null` khi resource là bắt buộc.

**Khi dùng.** Dùng sau validation format và trước policy hoặc nghiệp vụ cần model chắc chắn tồn tại. Không dùng để thay validation: input sai kiểu mà cần HTTP 422 phải bị chặn ở Form Request.

> [!IMPORTANT]
> Đặt tenant constraint trong closure. Lookup model trước rồi mới kiểm tra tenant có thể làm lộ record ngoài tenant qua response, timing hoặc log.

## Khi dùng

Dùng sau validation format và trước policy hoặc nghiệp vụ cần model chắc chắn tồn tại. Không dùng để thay validation: input sai kiểu mà cần HTTP 422 phải bị chặn ở Form Request.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [model()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model)
- [models()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models)
- [integer()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-integer)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md`.
- Bài nguồn: **Các API Laravel 13 ít được chú ý**; context: **Bảng tổng quan API / Resolve model và parse input trong Form Request**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
