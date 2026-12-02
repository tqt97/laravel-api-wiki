---
id: eloquent-find-or-fail
title: Eloquent Builder::findOrFail()
summary: Tìm model theo primary key và ném ModelNotFoundException nếu thiếu một hoặc nhiều ID yêu cầu.
category: Laravel / Eloquent
language: PHP
source: Laravel Eloquent
version: Laravel 10–13
level: intermediate
tags: [eloquent, primary-key, exception, http-404]
related: [eloquent-first-or-fail, laravel-collection-first-or-fail]
updated: 2026-12-02
---

# Eloquent Builder::findOrFail()

`Illuminate\Database\Eloquent\Builder::findOrFail()` lookup model theo primary key của model. Một ID không tồn tại sẽ làm method ném `Illuminate\Database\Eloquent\ModelNotFoundException` thay vì trả `null`.

## Signature và return

```php
public function findOrFail($id, $columns = ['*']): Model|Collection
```

- `$id` là một primary key: trả một model.
- `$id` là mảng primary keys: trả Collection nếu tất cả model tồn tại.
- Thiếu model theo ID yêu cầu: ném `ModelNotFoundException`.
- Query vẫn chịu ảnh hưởng bởi global scopes, soft-delete scope và điều kiện builder đã thêm.

## Ví dụ

Lookup một model:

```php
$post = Post::query()->findOrFail($postId);
```

Lookup nhiều model:

```php
$posts = Post::query()->findOrFail([$firstId, $secondId]);
```

Nếu một ID không tồn tại, không nên giả định `$posts` là Collection chứa phần có sẵn; method fail theo contract all-or-fail. Nếu nghiệp vụ cho phép thiếu một phần, dùng `find()` rồi đối chiếu ID đầu vào với kết quả.

## Bản chất

`findOrFail()` thể hiện rõ lookup theo primary key và thực thi query tại database. Nó khác `firstOrFail()` ở chỗ điều kiện chính là key của model, không phải một predicate tùy ý như slug, trạng thái hay tenant.

Trong HTTP flow, Laravel thường biến `ModelNotFoundException` thành response 404. Đây không phải authorization check: biết primary key không có nghĩa user được phép xem record đó. Nếu record thuộc tenant/user, thêm scope vào query trước khi lookup.

## Khi dùng

- Endpoint hoặc use case yêu cầu resource theo primary key phải tồn tại.
- Muốn failure semantics nhất quán thay vì rải `if (!$model)` ở nhiều controller.
- Lookup nhiều ID chỉ khi thiếu bất kỳ ID nào thực sự là lỗi nghiệp vụ.

## Khi không dùng

- Lookup theo slug, email, trạng thái hoặc điều kiện khác primary key: dùng `where(...)->firstOrFail()`.
- Không tìm thấy là bình thường: dùng `find()` và xử lý `null`.
- Batch input có thể chứa ID không hợp lệ: dùng `find()` rồi tạo kết quả thiếu/đủ theo contract rõ ràng.
- Cần duy nhất theo business key: tạo unique index cho business key; `findOrFail()` chỉ biết primary key.

## So sánh với API gần giống

| API | Điều kiện | Kết quả khi thiếu |
| --- | --- | --- |
| `findOrFail($id)` | Primary key | `ModelNotFoundException` |
| `find($id)` | Primary key | `null` hoặc Collection tùy input |
| `where(...)->firstOrFail()` | Predicate tùy ý | `ModelNotFoundException` |
| `Collection::firstOrFail()` | Dữ liệu đã load | `ItemNotFoundException` |

## Mẹo và lưu ý

- Không nhận ID rồi query trước authorization scope; hãy scope query ngay từ đầu.
- Khi truyền nhiều ID, kiểm tra rõ nghiệp vụ có thật sự yêu cầu all-or-fail hay không.
- Thứ tự kết quả của lookup nhiều ID không nên được dùng như một contract hiển thị nếu query không có `orderBy()`.
- Dùng `withTrashed()` chỉ khi domain cho phép tìm soft-deleted model.

## API liên quan

- [`Builder::firstOrFail()`](./eloquent-first-or-fail) — tìm theo điều kiện query.
- [`Builder::find()`](https://laravel.com/docs/12.x/eloquent#retrieving-single-models) — nullable/partial lookup.
- [`Collection::firstOrFail()`](./laravel-collection-first-or-fail) — lọc dữ liệu trong memory.

## Nguồn và kiểm chứng

- [Laravel Eloquent — Not Found Exceptions](https://laravel.com/docs/12.x/eloquent#not-found-exceptions).
- [Laravel API — `Eloquent\Builder::findOrFail`](https://api.laravel.com/docs/12.x/Illuminate/Database/Eloquent/Builder.html#method_findOrFail).
- Snippet là minh họa; kiểm tra model key, scopes và soft-delete policy của project trước khi dùng.
