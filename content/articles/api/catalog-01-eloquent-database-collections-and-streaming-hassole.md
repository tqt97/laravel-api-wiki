---
id: catalog-01-eloquent-database-collections-and-streaming-hassole
title: hasSole()
summary: "Tra cứu hasSole(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, hassole]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# hasSole()

## Bản chất

`hasSole()` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Chọn đúng nơi chạy phép biến đổi / Tra cứu đúng một phần tử**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$exactlyOne = collect($alreadyLoaded)->hasSole(
    fn (array $row) => $row['active'] === true,
);
// Output: true khi có đúng một item match, false khi thiếu hoặc có nhiều.
```

**Bản chất.** `hasSole()` là predicate boolean, không ném lỗi cardinality như `sole()` và không trả item.

**Khi dùng.** Dùng khi chỉ cần quyết định boolean; nếu cần item và failure rõ, dùng `sole()`.

> [!NOTE]
> Tập rỗng trả false; đây không phải bằng chứng database không có row ngoài tập đã load.

| API | Lớp | Trường hợp thiếu/nhiều | Ghi chú |
| --- | --- | --- | --- |
| `first()` | Collection/Builder | `null` nếu thiếu; Builder lấy phần tử đầu | Query cần order tường minh nếu “đầu tiên” có ý nghĩa |
| `firstOrFail()` | Collection/Query Builder/Eloquent Builder | Ném exception riêng theo lớp | Collection ném `ItemNotFoundException`; Eloquent ném `ModelNotFoundException`; Query Builder ném `RecordNotFoundException` |
| `sole()` | Collection/Query Builder/Eloquent Builder | Thiếu hoặc nhiều hơn một đều lỗi | Collection dùng `ItemNotFoundException`/`MultipleItemsFoundException`; query dùng `RecordsNotFoundException`/`MultipleRecordsFoundException`; không tạo unique constraint |
| `hasSole()` | Collection | Boolean | Kiểm tra đúng một item theo predicate/key mà không trả item |

Không suy rộng exception từ một lớp sang lớp khác chỉ vì tên method giống nhau. `sole()` ở query có thể cần đọc thêm để xác định có hàng thứ hai; invariant vẫn nên được bảo vệ bằng unique index.

```php
$user = User::query()
    ->where('email', $email)
    ->sole();

$matching = collect($alreadyLoaded)->firstOrFail(
    fn (array $row) => $row['active'] === true,
);
// Output: query `sole()` yêu cầu đúng một row; Collection fallback trả item đầu tiên match hoặc ném lỗi nếu thiếu.
```

## Khi dùng

Dùng khi chỉ cần quyết định boolean; nếu cần item và failure rõ, dùng `sole()`.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Collection](./catalog-01-eloquent-database-collections-and-streaming-collection)
- [filter()](./catalog-01-eloquent-database-collections-and-streaming-filter)
- [LazyCollection](./catalog-01-eloquent-database-collections-and-streaming-lazycollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/collections-and-streaming.md`.
- Bài nguồn: **Collection, LazyCollection và truy vấn theo lô**; context: **Chọn đúng nơi chạy phép biến đổi / Tra cứu đúng một phần tử**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
