---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-save
title: save()
summary: "Tra cứu save(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, save]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# save()

## Bản chất

`save()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **`replicate()` và clone bản ghi / Lưu graph quan hệ: `push()` và transaction boundary**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$post->title = 'Bản cập nhật';
$saved = $post->save();
// Output: bool; chỉ instance này được lưu, không tự save graph relation.
```

**Bản chất.** `save()` chỉ persist instance hiện tại; relation child thay đổi phải được save riêng hoặc dùng graph path có transaction.

**Khi dùng.** Dùng khi chỉ model cha cần persist; nếu relation cũng thay đổi, save() không thay thế push() hoặc explicit child save.

`save()` lưu một model; `push()` đi qua các relation đã nạp trên model graph và lưu chúng đệ quy. Chỉ những relation đang nằm trên graph mới được lưu; eager-loading nhầm graph lớn làm tăng query và memory.

`pushQuietly()` lưu graph trong khi tắt model events theo semantics của API; chỉ dùng khi caller chủ động thay thế observer side effects. Không nhầm “quiet” với “atomic”.

> [!NOTE]
> `save()` chỉ persist instance hiện tại trong graph. Nếu parent và children phải all-or-nothing, test lỗi giữa các lần ghi phải chứng minh transaction boundary ở service; event ngoài DB vẫn cần outbox.

## Khi dùng

Dùng khi chỉ model cha cần persist; nếu relation cũng thay đổi, save() không thay thế push() hoặc explicit child save.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [whereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas)
- [with()](./catalog-01-eloquent-database-eloquent-relationships-and-state-with)
- [withWhereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-relationships-and-state.md`.
- Bài nguồn: **Eloquent: quan hệ, pivot và trạng thái model**; context: **`replicate()` và clone bản ghi / Lưu graph quan hệ: `push()` và transaction boundary**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
