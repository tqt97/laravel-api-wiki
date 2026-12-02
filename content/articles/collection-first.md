---
id: collection-first
title: Collection::first()
summary: Lấy phần tử đầu tiên hoặc phần tử đầu tiên thỏa callback; trả về default khi không có kết quả.
category: Laravel / Collections
language: PHP
source: Laravel Collection
version: Laravel 10–13
level: beginner
tags: [collection, first, nullable]
related: [laravel-collection-first-or-fail, eloquent-first-or-fail]
updated: 2026-12-02
---

# Collection::first()

`Illuminate\Support\Collection::first()` tìm phần tử đầu tiên trong Collection, hoặc phần tử đầu tiên mà callback chấp nhận. Khi không có phần tử phù hợp, method trả về `$default`; nếu không truyền default, giá trị mặc định là `null`.

## Signature và return

```php
public function first(?callable $callback = null, mixed $default = null): mixed
```

- Không có callback: trả phần tử đầu tiên theo thứ tự hiện tại của Collection.
- Có callback: callback nhận value và key; phần tử đầu tiên có kết quả truthy được trả về.
- Không match: trả `$default`, không ném exception.
- Đây là thao tác trên dữ liệu đã ở trong PHP memory, không tạo SQL.

## Ví dụ

```php
use Illuminate\Support\Collection;

$users = new Collection([
    ['id' => 1, 'role' => 'member'],
    ['id' => 2, 'role' => 'admin'],
]);

$admin = $users->first(
    fn (array $user): bool => $user['role'] === 'admin',
);

// ['id' => 2, 'role' => 'admin']
$missing = $users->first(
    fn (array $user): bool => $user['id'] === 404,
    ['id' => 0, 'role' => 'guest'],
);

// ['id' => 0, 'role' => 'guest']
```

## Bản chất

Collection duyệt tuần tự theo thứ tự đang có và dừng ở match đầu tiên. “Đầu tiên” không có ý nghĩa nghiệp vụ độc lập; nó phụ thuộc thứ tự dữ liệu đã được tạo hoặc đã được sắp xếp trước đó.

Callback nên trả boolean rõ ràng. Nếu callback cần đọc key, khai báo tham số thứ hai; đừng dùng `array_filter()` rồi lấy phần tử đầu nếu chỉ cần dừng ngay tại match đầu tiên.

## Khi dùng

- Dữ liệu đã load trong memory và tập dữ liệu có kích thước phù hợp.
- Không tìm thấy là trạng thái bình thường, cần tự quyết định fallback.
- Cần trả một object/array mặc định thay vì phân nhánh exception.

## Khi không dùng

- Dữ liệu còn ở database hoặc có thể lớn: đưa điều kiện vào query rồi dùng Eloquent `first()`.
- Không tìm thấy là invariant lỗi: dùng `firstOrFail()` để không quên xử lý nhánh thiếu dữ liệu.
- Cần tìm theo primary key: dùng `find()`/`findOrFail()` ở Eloquent builder.
- Cần duy nhất tuyệt đối: dùng unique constraint; `first()` chỉ chọn một phần tử, không kiểm tra duplicate.

## Phân biệt với API gần giống

| API | Owner | Nơi lọc | Không tìm thấy |
| --- | --- | --- | --- |
| `Collection::first()` | `Illuminate\Support\Collection` | PHP memory | `$default`, mặc định `null` |
| `Collection::firstOrFail()` | `Illuminate\Support\Collection` | PHP memory | `ItemNotFoundException` |
| Eloquent `first()` | `Eloquent\Builder` | Database | `null` |
| Eloquent `firstOrFail()` | `Eloquent\Builder` | Database | `ModelNotFoundException` |

## Mẹo và lưu ý

- Một phần tử thật sự có giá trị `null` và trạng thái “không match” đều có thể cho kết quả `null`. Dùng sentinel nếu cần phân biệt:

  ```php
  $notFound = new stdClass();
  $result = $items->first($predicate, $notFound);

  if ($result === $notFound) {
      // Không có phần tử phù hợp.
  }
  ```

- Nếu thứ tự quyết định kết quả, hãy `sortBy()` trước và ghi rõ tiêu chí.
- Đừng dùng callback có side effect khó đoán; method chỉ nên trả lời câu hỏi “match đầu tiên là gì?”.

## API liên quan

- [`Collection::firstOrFail()`](./laravel-collection-first-or-fail) — fail rõ ràng khi không có match.
- [`Eloquent Builder::firstOrFail()`](./eloquent-first-or-fail) — tìm ở database.
- [`Eloquent Builder::findOrFail()`](./eloquent-find-or-fail) — tìm theo primary key.

## Nguồn và kiểm chứng

- [Laravel Collections — `first`](https://laravel.com/docs/12.x/collections#method-first).
- [Laravel API — `Collection::first`](https://api.laravel.com/docs/12.x/Illuminate/Support/Collection.html#method_first).
- Ví dụ là minh họa; cần chạy trong project có Laravel tương ứng nếu phụ thuộc type cụ thể của Collection.
