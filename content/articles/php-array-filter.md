---
id: php-array-filter
title: PHP array_filter()
summary: Lọc phần tử mảng bằng callback; giữ nguyên key và có mode để callback nhận value, key hoặc cả hai.
category: PHP / Arrays
language: PHP
source: PHP Standard Library
version: PHP 8.1+
level: intermediate
tags: [php, array, filter, keys]
related: [collection-first, laravel-collection-first-or-fail]
updated: 2026-12-02
---

# `array_filter()`

`array_filter()` tạo một array mới chỉ gồm các phần tử callback chấp nhận. Hàm không re-index key; đây là điểm khác quan trọng khi kết quả được encode thành JSON hoặc truyền vào API yêu cầu JSON list.

## Signature và return

```php
array_filter(
    array $array,
    ?callable $callback = null,
    int $mode = 0,
): array
```

- `mode = 0`: callback nhận value.
- `ARRAY_FILTER_USE_KEY`: callback nhận key.
- `ARRAY_FILTER_USE_BOTH`: callback nhận value trước, key sau.
- Callback trả truthy thì phần tử được giữ.
- Key cũ được giữ nguyên; input không bị mutate.

## Ví dụ

```php
$values = [10 => 0, 11 => '0', 12 => '', 13 => 'php'];

$filtered = array_filter(
    $values,
    static fn (mixed $value): bool => $value !== '',
);

// [10 => 0, 11 => '0', 13 => 'php']
```

Lọc theo key hoặc cả value/key:

```php
$fields = ['name' => 'Ada', 'internal_id' => 'A-1'];

$publicFields = array_filter(
    $fields,
    static fn (string $key): bool => !str_starts_with($key, 'internal_'),
    ARRAY_FILTER_USE_KEY,
);

// ['name' => 'Ada']
```

## Bẫy khi bỏ callback

```php
$result = array_filter([0, '0', false, null, '', [], 'ok']);

// [6 => 'ok']
```

Không truyền callback nghĩa là loại giá trị được PHP đánh giá là `false`, gồm `0`, `'0'`, `false`, `null`, `''` và array rỗng. Không dùng dạng này nếu `0`, `'0'` hoặc `false` là dữ liệu hợp lệ cần giữ.

## Bản chất và key

`array_filter()` chỉ lọc; nó không biến associative array thành list. Khi output đi qua `json_encode()`, key số không liên tục có thể được serialize như object thay vì JSON array. Nếu API cần list tuần tự, re-index sau khi lọc:

```php
$list = array_values(array_filter(
    $values,
    static fn (mixed $value): bool => $value !== '',
));
```

Không sửa array đang được duyệt bên trong callback; giữ callback thuần giúp tránh behavior khó đoán và làm code dễ test hơn.

## Khi dùng

- Array nhỏ hoặc vừa, điều kiện lọc nằm trong PHP.
- Cần giữ key gốc để map kết quả về input.
- Muốn lọc theo key bằng `ARRAY_FILTER_USE_KEY` hoặc theo value/key bằng `ARRAY_FILTER_USE_BOTH`.

## Khi cân nhắc lựa chọn khác

- Cần list tuần tự: dùng `array_values()` sau filter.
- Cần pipeline Laravel: dùng Collection khi các operation tiếp theo thực sự thuộc Collection API.
- Dữ liệu còn ở database: lọc tại query thay vì load toàn bộ rồi `array_filter()`.
- Cần biến đổi phần tử chứ không chỉ loại bỏ: dùng `array_map()` hoặc pipeline phù hợp.

## Mẹo và lưu ý

- Khai báo kiểu callback rõ ràng khi input đã có shape ổn định.
- Với predicate phân biệt `0`, `false`, `null` và chuỗi rỗng, dùng điều kiện strict thay vì bỏ callback.
- `array_filter()` không bảo đảm output là list; kiểm tra shape trước khi trả JSON.

## API liên quan

- [`Collection::filter()`](https://laravel.com/docs/12.x/collections#method-filter) — pipeline trên Laravel Collection.
- [`array_values()`](https://www.php.net/manual/en/function.array-values.php) — re-index thành list tuần tự.
- [`Collection::first()`](./collection-first) — lấy phần tử đầu tiên sau khi đã có Collection.

## Nguồn và kiểm chứng

- [PHP manual — `array_filter`](https://www.php.net/manual/en/function.array-filter.php).
- [PHP manual — `ARRAY_FILTER_USE_KEY` và `ARRAY_FILTER_USE_BOTH`](https://www.php.net/manual/en/array.filters.php).
- Ví dụ yêu cầu PHP 8.1+ vì dùng `str_starts_with()`; phần `array_filter()` cơ bản có lịch sử hỗ trợ rộng hơn.
