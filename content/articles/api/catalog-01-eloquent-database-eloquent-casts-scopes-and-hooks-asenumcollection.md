---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asenumcollection
title: AsEnumCollection
summary: "Tra cứu AsEnumCollection: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, asenumcollection]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection]
updated: 2026-12-02
---
# AsEnumCollection

## Bản chất

`AsEnumCollection` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **Bảng tổng quan API / Attribute casts**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
protected function casts(): array
{
    return ['states' => AsEnumCollection::of(OrderState::class)];
}

$order->states = collect([OrderState::Paid]);
$order->save();
// Output: states hydrate thành Collection<OrderState>; backed value lạ có thể fail khi đọc.
```

**Bản chất.** `AsEnumCollection` map từng phần tử JSON qua backed enum khi hydrate và ghi lại enum value khi serialize; nó tạo coupling giữa dữ liệu lưu trữ và tập enum.

**Khi dùng.** Dùng khi mọi state hợp lệ phải nằm trong enum và migration dữ liệu có kế hoạch; không dùng cho JSON metadata tự do hoặc dữ liệu legacy chưa kiểm kê.

> [!WARNING]
> Trước khi rollout, phải kiểm kê backed value cũ. Một value lạ có thể làm query hydrate thất bại; policy phải chọn fail, quarantine hoặc migrate rõ ràng.

## Khi dùng

Dùng khi mọi state hợp lệ phải nằm trong enum và migration dữ liệu có kế hoạch; không dùng cho JSON metadata tự do hoặc dữ liệu legacy chưa kiểm kê.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [array](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array)
- [AsArrayObject](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject)
- [AsCollection](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md`.
- Bài nguồn: **Eloquent: casts, accessors, scopes và query hooks**; context: **Bảng tổng quan API / Attribute casts**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
