---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-withrelationshipautoloading
title: withRelationshipAutoloading()
summary: "Tra cứu withRelationshipAutoloading(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, withrelationshipautoloading]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# withRelationshipAutoloading()

## Bản chất

`withRelationshipAutoloading()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **Relation method và dynamic property / Truy vấn tồn tại quan hệ và eager load cùng điều kiện**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$users = User::where('active', true)
    ->get()
    ->withRelationshipAutoloading();

foreach ($users as $user) {
    echo $user->posts->count();
}
// Output: relation posts được autoload theo collection khi consumer truy cập.
```

**Bản chất.** `withRelationshipAutoloading()` opt-in autoload theo collection hiện tại; query bổ sung được phát sinh khi consumer chạm tới relation chưa tải.

**Khi dùng.** Dùng cho collection dùng chung giữa nhiều consumer khi khó khai báo graph trước; endpoint ổn định nên ưu tiên `with()` để query plan tường minh.

> [!NOTE]
> Automatic loading có thể làm tăng query, row và memory ngoài call site; đo query count với serializer thực tế thay vì chỉ kiểm tra số query trong controller.

## Khi dùng

Dùng cho collection dùng chung giữa nhiều consumer khi khó khai báo graph trước; endpoint ổn định nên ưu tiên `with()` để query plan tường minh.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [whereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas)
- [with()](./catalog-01-eloquent-database-eloquent-relationships-and-state-with)
- [withWhereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-relationships-and-state.md`.
- Bài nguồn: **Eloquent: quan hệ, pivot và trạng thái model**; context: **Relation method và dynamic property / Truy vấn tồn tại quan hệ và eager load cùng điều kiện**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
