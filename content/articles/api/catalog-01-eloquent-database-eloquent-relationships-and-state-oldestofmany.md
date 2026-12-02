---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-oldestofmany
title: oldestOfMany()
summary: "Tra cứu oldestOfMany(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, oldestofmany]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# oldestOfMany()

## Bản chất

`oldestOfMany()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **Eager loading có điều kiện và morph / `belongsToMany` và pivot lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function latestPrice(): HasOne
{
    return $this->hasOne(Price::class)->latestOfMany('published_at');
}

$price = Product::query()->with('latestPrice')->findOrFail($productId);
// Output: mỗi product nhận một Price đại diện theo aggregate/order đã chọn.
```

**Bản chất.** `latestOfMany()`/`oldestOfMany()` chọn một child đại diện trong relation; `ofMany()` cho phép chỉ định aggregate và tie-breaker. Đây là relation query, không phải `latest()` trên toàn bộ collection sau khi hydrate.

**Khi dùng.** Dùng cho current price/latest status hoặc one-of-many snapshot; tạo index theo foreign key + cột aggregate và định nghĩa tie-breaker khi timestamp trùng.

> [!NOTE]
> Nếu nhiều child có cùng giá trị aggregate, thiếu tie-breaker có thể làm bản ghi đại diện không deterministic; kiểm tra SQL/index trên driver mục tiêu.


One-of-many biểu diễn child được chọn theo aggregate/tie-breaker và predicate (ví dụ giá mới nhất đã hiệu lực). Thêm tie-breaker unique để kết quả xác định khi timestamp trùng. Tạo index theo query plan. Có giới hạn engine/type; PostgreSQL không hỗ trợ `MAX` trên UUID cho one-of-many, nên chọn khóa sortable khác hoặc query design khác.

## Khi dùng

Dùng cho current price/latest status hoặc one-of-many snapshot; tạo index theo foreign key + cột aggregate và định nghĩa tie-breaker khi timestamp trùng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [whereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas)
- [with()](./catalog-01-eloquent-database-eloquent-relationships-and-state-with)
- [withWhereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-relationships-and-state.md`.
- Bài nguồn: **Eloquent: quan hệ, pivot và trạng thái model**; context: **Eager loading có điều kiện và morph / `belongsToMany` và pivot lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
