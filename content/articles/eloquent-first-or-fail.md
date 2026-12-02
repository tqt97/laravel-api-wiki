---
id: eloquent-first-or-fail
title: Eloquent Builder::firstOrFail()
summary: Thực thi query và yêu cầu phải có ít nhất một model phù hợp; thiếu model sẽ ném ModelNotFoundException.
category: Laravel / Eloquent
language: PHP
source: Laravel Eloquent
version: Laravel 10–13
level: intermediate
tags: [eloquent, query, exception, http-404]
related: [eloquent-find-or-fail, laravel-collection-first-or-fail]
updated: 2026-12-02
---

# Eloquent Builder::firstOrFail()

`Illuminate\Database\Eloquent\Builder::firstOrFail()` thêm giới hạn một bản ghi vào query, thực thi query và trả model đầu tiên. Nếu không có model phù hợp, method ném `Illuminate\Database\Eloquent\ModelNotFoundException`.

## Signature và return

```php
public function firstOrFail($columns = ['*']): Model
```

- Query chỉ được thực thi khi gọi `firstOrFail()`; xây builder trước đó chưa query database.
- Có match: trả một model đã hydrate.
- Không match: ném `ModelNotFoundException`, không trả `null`.
- Model vẫn chịu ảnh hưởng bởi global scopes, soft-delete scope và các điều kiện đã thêm vào builder.

## Ví dụ

```php
$post = Post::query()
    ->where('slug', $slug)
    ->where('status', 'published')
    ->firstOrFail();

return response()->json($post);
```

Trong HTTP request, Laravel thường chuyển `ModelNotFoundException` thành 404. Điều đó không thay thế authorization: query phải scope theo tenant/user trước khi gọi method.

## Bản chất

Builder thực hiện việc lọc tại database, thường với điều kiện tương đương `WHERE ... LIMIT 1`, sau đó hydrate model đầu tiên. Nếu nhiều hàng match, bản ghi nào được gọi là “đầu tiên” chỉ xác định được khi query có `orderBy()` phù hợp.

`firstOrFail()` không kiểm tra uniqueness. Nếu domain yêu cầu một slug duy nhất, cần unique index ở database; việc “lấy first” không biến dữ liệu trùng thành hợp lệ.

## Khi dùng

- Tài nguyên bắt buộc phải tồn tại theo slug, trạng thái, tenant hoặc nhiều điều kiện khác.
- Muốn query và failure semantics nằm cùng một boundary.
- Muốn exception flow của Laravel xử lý resource missing theo HTTP contract.

## Khi không dùng

- Không tìm thấy là kết quả bình thường: dùng `first()` và xử lý `null`.
- Lookup theo primary key: `findOrFail($id)` thể hiện ý nghĩa rõ hơn.
- Cần nhiều model: dùng `get()`, `firstOrFail()` không phải API list.
- Cần kiểm tra duy nhất: thêm database constraint và xử lý lỗi constraint phù hợp.

## So sánh với API gần giống

| API | Input chính | Không tìm thấy | Nơi thực thi |
| --- | --- | --- | --- |
| `Builder::first()` | Điều kiện query | `null` | Database |
| `Builder::firstOrFail()` | Điều kiện query | `ModelNotFoundException` | Database |
| `Builder::findOrFail($id)` | Primary key | `ModelNotFoundException` | Database |
| `Collection::firstOrFail()` | Collection đã load | `ItemNotFoundException` | PHP memory |

## Mẹo và lưu ý

- Đặt điều kiện authorization/scope trước `firstOrFail()`, không lấy model rồi mới quyết định có được xem hay không.
- Thêm `orderBy()` khi nhiều bản ghi có thể match và kết quả cần deterministic.
- Chỉ chọn columns cần thiết khi đã hiểu model/accessor/relationship nào cần dữ liệu đầy đủ.
- Soft-deleted model thường không match nếu model có `SoftDeletes`; dùng `withTrashed()` khi nghiệp vụ cho phép.

## API liên quan

- [`Builder::findOrFail()`](./eloquent-find-or-fail) — lookup bằng primary key.
- [`Builder::first()`](https://laravel.com/docs/12.x/eloquent#retrieving-single-models) — trả `null` khi thiếu.
- [`Collection::firstOrFail()`](./laravel-collection-first-or-fail) — không query database.

## Nguồn và kiểm chứng

- [Laravel Eloquent — Not Found Exceptions](https://laravel.com/docs/12.x/eloquent#not-found-exceptions).
- [Laravel API — `Eloquent\Builder::firstOrFail`](https://api.laravel.com/docs/12.x/Illuminate/Database/Eloquent/Builder.html#method_firstOrFail).
- Snippet là minh họa; SQL thực tế còn phụ thuộc connection, global scopes, selected columns và relationship strategy.
