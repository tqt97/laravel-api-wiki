---
id: catalog-01-eloquent-database-collections-and-streaming-when-condition-callback
title: when($condition, $callback)
summary: "Tra cứu when($condition, $callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, when-condition-callback]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# when($condition, $callback)

## Bản chất

`when($condition, $callback)` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Tra cứu đúng một phần tử / Biến đổi Collection hữu ích**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$result = collect($orders)->when(
    $includeArchived,
    fn (Collection $items) => $items->whereNotNull('archived_at'),
);
// Output: callback chỉ chạy khi condition truthy; collection vẫn được trả về.
```

**Bản chất.** `when()` là conditional pipeline trong memory; nó không thay conditional query builder và callback có thể trả output khác nếu viết không cẩn thận.

**Khi dùng.** Dùng cho filter presentation nhỏ; với query lớn, dùng `Builder::when()` trước khi execute để điều kiện chạy ở database.

> [!NOTE]
> Cùng tên `when()` nhưng receiver Collection và Builder có cost/side effect khác nhau.

| `API` | Input → output | Side effect/giới hạn |
| `---` | --- | --- |
| `partition($callback)` | Collection → hai Collection | Materialized; callback chạy trên từng item |
| `keyBy($key)` | Collection → map theo key | Key trùng: phần tử sau thay phần tử trước |
| `mapWithKeys($callback)` | Collection → Collection key/value | Mỗi callback nên trả một cặp; key trùng có thể ghi đè |
| `mapInto($class)` | Collection → object của class đích | Mỗi item truyền thành argument constructor; constructor failure dừng phép biến đổi |
| `ensure($type)` | Collection → Collection | Ném `UnexpectedValueException` nếu item không đúng type; assertion runtime chứ không thay validation input |
| `pipe($callback)` | Collection → kết quả bất kỳ | Chuyển collection cho một callback |
| `pipeThrough([...])` | Collection → kết quả cuối | Chạy closure tuần tự; kết quả trung gian không nhất thiết là Collection |
| `when($condition, $callback)` | Collection → Collection hoặc callback result | Conditional pipeline; giữ callback ngắn và tránh ẩn query side effect |
| `sliding($size, $step)` | Collection → các cửa sổ con | Hữu ích cho batch/window nhỏ; Collection nguồn vẫn ở memory |

```php
$byStatus = Order::query()
    ->where('created_at', '>=', now()->subDay())
    ->get(['id', 'status', 'total_minor'])
    ->groupBy('status');
// Output: rows được hydrate trước rồi group trong memory theo status.

[$paid, $other] = collect($orders)->partition(
    fn (Order $order) => $order->status === 'paid',
);
```

Nếu truy vấn có thể trả hàng trăm nghìn rows, `get()->groupBy()` thường là dấu hiệu đang materialize dữ liệu quá lớn. Dùng `groupBy` SQL, aggregate hoặc cursor/chunk tùy yêu cầu.

## Khi dùng

Dùng cho filter presentation nhỏ; với query lớn, dùng `Builder::when()` trước khi execute để điều kiện chạy ở database.

## Khi không dùng

| `API` | Input → output | Side effect/giới hạn | | `---` | --- | --- | | `partition($callback)` | Collection → hai Collection | Materialized; callback chạy trên từng item | | `keyBy($key)` | Collection → map theo key | Key trùng: phần tử sau thay phần tử trước | | `mapWithKeys($callback)` | Collection → Collection key/value | Mỗi callback nên trả một cặp; key trùng có thể ghi đè | | `mapInto($class)` | Collection → object của class đích | Mỗi item truyền thành argument constructor; constructor failure dừng phép biến đổi | | `ensure($type)` | Collection → Collection | Ném `UnexpectedValueException` nếu item không đúng type; assertion runtime chứ không thay validation input | | `pipe($callback)` | Collection → kết quả bất kỳ | Chuyển collection cho một callback | | `pipeThrough([...])` | Collection → kết quả cuối | Chạy closure tuần tự; kết quả trung gian không nhất thiết là Collection | | `when($condition, $callback)` | Collection → Collection hoặc callback result | Conditional pipeline; giữ callback ngắn và tránh ẩn query side effect | | `sliding($size, $step)` | Collection → các cửa sổ con | Hữu ích cho batch/window nhỏ; Collection nguồn vẫn ở memory | ```php $byStatus = Order::query()     ->where('created_at', '>=', now()->subDay())     ->get(['id', 'status', 'total_minor'])     ->groupBy('status'); // Output: rows được hydrate trước rồi group trong memory theo status.

## API liên quan

- [Collection](./catalog-01-eloquent-database-collections-and-streaming-collection)
- [filter()](./catalog-01-eloquent-database-collections-and-streaming-filter)
- [LazyCollection](./catalog-01-eloquent-database-collections-and-streaming-lazycollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/collections-and-streaming.md`.
- Bài nguồn: **Collection, LazyCollection và truy vấn theo lô**; context: **Tra cứu đúng một phần tử / Biến đổi Collection hữu ích**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
