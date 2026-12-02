---
id: laravel-collection-first-or-fail
title: Collection::firstOrFail()
summary: Tìm phần tử đầu tiên thỏa điều kiện trong Collection và ném ItemNotFoundException nếu không có.
category: Laravel / Collections
language: PHP
source: Laravel Collection
version: Laravel 10–13
level: intermediate
tags: [collection, exception, first, in-memory]
related: [eloquent-first-or-fail, collection-first]
updated: 2026-12-02
---

# Collection::firstOrFail()

`Illuminate\Support\Collection::firstOrFail()` tìm phần tử đầu tiên trong Collection hoặc phần tử đầu tiên mà callback chấp nhận. Nếu không có kết quả, method ném `Illuminate\Support\ItemNotFoundException` thay vì trả `null`.

## Signature và return

```php
public function firstOrFail(?callable $callback = null): mixed
```

- Không có callback: kiểm tra phần tử đầu tiên theo thứ tự hiện tại.
- Có callback: callback nhận value và key, method dừng ở match đầu tiên.
- Có match: trả chính value trong Collection.
- Không match: ném `ItemNotFoundException`.

## Ví dụ

```php
use Illuminate\Support\Collection;

$rows = new Collection([
    ['id' => 10, 'active' => false],
    ['id' => 11, 'active' => true],
]);

$matching = $rows->firstOrFail(
    fn (array $row): bool => $row['active'] === true,
);

// ['id' => 11, 'active' => true]
```

Không có match:

```php
$rows->firstOrFail(fn (array $row): bool => $row['id'] === 999);

// Illuminate\Support\ItemNotFoundException
```

## Bản chất

Method duyệt dữ liệu đã nằm trong PHP memory, theo thứ tự hiện tại, và dừng ở item đầu tiên thỏa callback. Nó không chạy SQL, không lazy-load nguồn dữ liệu và không kiểm tra quyền truy cập/tenant scope.

`firstOrFail()` chỉ assert rằng có ít nhất một item phù hợp. Nếu có nhiều item, method vẫn trả item đầu tiên; nó không kiểm tra uniqueness.

## Khi dùng

- Pipeline trước đó đã load đúng tập dữ liệu và không có kết quả là trạng thái lỗi cần fail rõ.
- Muốn giữ invariant “Collection này bắt buộc phải có item phù hợp”.
- Muốn phân biệt rõ code path thiếu dữ liệu với một value `null` hợp lệ.

## Khi không dùng

- Tập dữ liệu còn ở database hoặc có thể lớn: lọc ở query boundary.
- Không tìm thấy là trạng thái bình thường: dùng `Collection::first()`.
- Muốn Laravel HTTP flow tự chuyển model không tồn tại thành 404: dùng Eloquent `firstOrFail()`/`findOrFail()`.
- Cần duy nhất: thêm unique constraint hoặc kiểm tra nghiệp vụ riêng; method không làm việc đó.

## So sánh với Eloquent `firstOrFail()`

| | Collection `firstOrFail()` | Eloquent Builder `firstOrFail()` |
| --- | --- | --- |
| Đối tượng gọi | Collection trong memory | Query builder |
| Nơi lọc | PHP | Database qua SQL |
| Không tìm thấy | `ItemNotFoundException` | `ModelNotFoundException` |
| HTTP 404 | Không có semantics model 404 tự động | Laravel thường chuyển `ModelNotFoundException` thành 404 trong HTTP flow |
| Chi phí chính | Dữ liệu đã load và duyệt tuần tự | Query, hydrate model và network/DB latency |

## Mẹo và lưu ý

- Callback nên dùng so sánh strict khi dữ liệu có thể khác kiểu.
- Nếu “đầu tiên” phụ thuộc nghiệp vụ, sắp xếp Collection trước và ghi rõ thứ tự.
- Bắt đúng `ItemNotFoundException` nếu cần fallback. Không bắt mọi `Throwable`, vì sẽ che exception bên trong callback.
- Với nguồn lớn, cân nhắc `LazyCollection` hoặc query database; đừng tải cả tập chỉ để tìm một item.

## API liên quan

- [`Collection::first()`](./collection-first) — trả default khi không có match.
- [`Eloquent Builder::firstOrFail()`](./eloquent-first-or-fail) — lọc tại database.
- [`Eloquent Builder::findOrFail()`](./eloquent-find-or-fail) — lookup theo primary key.

## Nguồn và kiểm chứng

- [Laravel Collections — `firstOrFail`](https://laravel.com/docs/12.x/collections#method-firstOrFail).
- [Laravel API — `Collection::firstOrFail`](https://api.laravel.com/docs/12.x/Illuminate/Support/Collection.html#method_firstOrFail).
- Snippet là minh họa; exception name và behavior cần chạy lại khi đổi major Laravel.
