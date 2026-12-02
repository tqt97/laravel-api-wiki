---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model
title: model()
summary: "Tra cứu model(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, model, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-integer]
updated: 2026-12-02
---
# model()

## Bản chất

`model()` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **Bảng tổng quan API / Resolve model và parse input trong Form Request**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$project = $request->model(
    'project_id',
    Project::class,
    fn (Builder $query) => $query->where('tenant_id', $request->user()->tenant_id),
);

return $project
    ? response()->json(['id' => $project->getKey()])
    : response()->json(['data' => null]);
// Output: Project nếu identifier tồn tại trong tenant; null nếu lookup không resolve được.
```

**Bản chất.** `model()` lấy identifier từ input, dựng query cho class model và trả một model hoặc `null`. Closure đưa tenant scope hoặc điều kiện lookup vào cùng query. Đây là nullable lookup, không phải assertion rằng input bắt buộc tồn tại.

**Khi dùng.** Dùng cho filter tùy chọn, relation có thể vắng mặt hoặc endpoint muốn tự chọn response khi resource không tồn tại. Validate format trước nếu `project_id` phải là integer/UUID.

> [!WARNING]
> `null` có thể do thiếu input, identifier sai hoặc record nằm ngoài tenant. Nếu các trường hợp phải trả 422 và 404 khác nhau, hãy validate trước rồi dùng scope tenant trong resolver; đừng resolve toàn cục rồi mới kiểm tra tenant.

## Khi dùng

Dùng cho filter tùy chọn, relation có thể vắng mặt hoặc endpoint muốn tự chọn response khi resource không tồn tại. Validate format trước nếu `project_id` phải là integer/UUID.

## Khi không dùng

Nếu các trường hợp phải trả 422 và 404 khác nhau, hãy validate trước rồi dùng scope tenant trong resolver; đừng resolve toàn cục rồi mới kiểm tra tenant.

## API liên quan

- [modelOrFail()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail)
- [models()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models)
- [integer()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-integer)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md`.
- Bài nguồn: **Các API Laravel 13 ít được chú ý**; context: **Bảng tổng quan API / Resolve model và parse input trong Form Request**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
