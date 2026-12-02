---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-loadmissing
title: loadMissing()
summary: "Tra cứu loadMissing(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, loadmissing]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# loadMissing()

## Bản chất

`loadMissing()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **Relation method và dynamic property / Truy vấn tồn tại quan hệ và eager load cùng điều kiện**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$post = Post::query()->firstOrFail();
$post->loadMissing('comments');
// Output: comments chỉ được query nếu relation chưa loaded; model hiện tại được mutate.
```

**Bản chất.** `loadMissing()` eager load bổ sung trên model/collection đã tồn tại nhưng bỏ qua relation đã loaded. Nó là runtime query boundary, không phải preload guarantee của query ban đầu.

**Khi dùng.** Dùng ở serializer/service dùng chung khi không kiểm soát nguồn model; dùng `with()` ở query boundary nếu cần query count và graph deterministic.

> [!NOTE]
> Gọi `loadMissing()` trong vòng lặp từng model vẫn có thể tạo N+1. Test trên cả một model và một collection để kiểm tra số query thực tế.

## Khi dùng

Dùng ở serializer/service dùng chung khi không kiểm soát nguồn model; dùng `with()` ở query boundary nếu cần query count và graph deterministic.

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
