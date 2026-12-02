---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-lockforupdate
title: lockForUpdate()
summary: "Tra cứu lockForUpdate(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, lockforupdate]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# lockForUpdate()

## Bản chất

`lockForUpdate()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **`belongsToMany` và pivot lifecycle / `fresh()` và `refresh()`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::transaction(function () use ($orderId): void {
    $order = Order::query()->whereKey($orderId)->lockForUpdate()->firstOrFail();
    $order->status = 'processing';
    $order->save();
});
// Output: row được đọc dưới update lock trong transaction rồi mới ghi; refresh() không tự tạo lock.
```

**Bản chất.** `lockForUpdate()` yêu cầu database khóa row được chọn cho tới khi transaction kết thúc; đây là query lock, không phải method làm mới instance hiện có.

**Khi dùng.** Dùng khi cần serialize read-modify-write trên cùng row; nếu chỉ cần làm mới object PHP thì dùng `refresh()` và chấp nhận không có lock.

> [!WARNING]
> Nếu query nằm ngoài transaction hoặc dùng sai connection, lock không bảo vệ workflow; kiểm tra index, timeout, isolation và deadlock policy trên engine thật.



`fresh()` không mutate instance ban đầu và eager load relation theo danh sách truyền vào. `refresh()` thay attribute của chính instance từ database và làm mới các relation đã load. Nếu cần khóa khi đọc để chuẩn bị ghi cạnh tranh, query lại bằng `lockForUpdate()` trong transaction; `refresh()` tự nó không tạo row lock.

> [!NOTE]
> Sau `fresh()`, thay reference trong collection/service nếu caller cần state mới; object cũ vẫn giữ dữ liệu cũ.

## Khi dùng

Dùng khi cần serialize read-modify-write trên cùng row; nếu chỉ cần làm mới object PHP thì dùng `refresh()` và chấp nhận không có lock.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [whereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas)
- [with()](./catalog-01-eloquent-database-eloquent-relationships-and-state-with)
- [withWhereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-relationships-and-state.md`.
- Bài nguồn: **Eloquent: quan hệ, pivot và trạng thái model**; context: **`belongsToMany` và pivot lifecycle / `fresh()` và `refresh()`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
