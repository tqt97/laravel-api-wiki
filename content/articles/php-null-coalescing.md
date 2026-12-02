---
id: php-null-coalescing
title: Toán tử null coalescing ??
summary: Chọn giá trị bên phải khi toán hạng trái không tồn tại hoặc có giá trị null, nhưng vẫn giữ 0, false và chuỗi rỗng.
category: PHP / Language
language: PHP
source: PHP Language
version: PHP 7+
level: beginner
tags: [php, null, operator, default]
related: [php-array-filter]
updated: 2026-12-02
---

# Toán tử null coalescing `??`

`$value ?? $default` trả `$value` khi biến, array key hoặc property tồn tại và khác `null`. Nếu toán hạng trái không tồn tại hoặc là `null`, nó trả `$default` mà không phát sinh notice cho trường hợp biến/key chưa tồn tại.

## Signature và return

```php
$result = $left ?? $right;
```

- `??` là short-circuit: nếu `$left` hợp lệ, `$right` không được evaluate.
- Nó kiểm tra null/missing, không kiểm tra truthiness.
- Có thể chain: `$a ?? $b ?? $fallback`.
- Có từ PHP 7.0; null coalescing assignment `??=` có từ PHP 7.4.

## Ví dụ

```php
$input = [
    'name' => '',
    'page' => 0,
];

$name = $input['name'] ?? 'Guest'; // ''
$page = $input['page'] ?? 1;        // 0
$limit = $input['limit'] ?? 20;    // 20
```

Với nested input, có thể chain an toàn:

```php
$timezone = $request['user']['timezone'] ?? 'UTC';
```

`??` chỉ cung cấp default. Dữ liệu request vẫn cần validation và normalization riêng.

## Bản chất

Với array key, `??` gần với `isset($array['key']) ? $array['key'] : $default`, nhưng biểu đạt ý định ngắn hơn và tránh đọc key thiếu. Nó không gọi `empty()` và không coi `0`, `'0'`, `false` hoặc `''` là thiếu.

## So sánh với `?:` và `isset()`

| Biểu thức | Default khi |
| --- | --- |
| `$value ?? $default` | `$value` missing hoặc `null` |
| `$value ?: $default` | `$value` là falsy, gồm `0`, `false`, `''` |
| `isset($value)` | biến/key tồn tại và khác `null` |

```php
$count = 0;

$withNullCoalescing = $count ?? 10; // 0
$withElvis = $count ?: 10;          // 10
```

Chọn toán tử theo nghiệp vụ: “null/missing” khác với “empty/falsy”.

## Null coalescing assignment

Khi muốn gán default vào chính biến nếu nó đang missing/null:

```php
$options['timeout'] ??= 5;
```

Đây là syntax PHP 7.4+. Không dùng nếu cần phân biệt key có giá trị `null` với key chưa tồn tại; cả hai đều kích hoạt assignment.

## Khi dùng

- Giá trị optional có default rõ ràng.
- Đọc config/input có thể thiếu key.
- Giữ nguyên các giá trị hợp lệ như `0`, `false` hoặc chuỗi rỗng.

## Khi không dùng

- Cần reject input thiếu hoặc sai format: validate thay vì âm thầm default.
- Chuỗi rỗng cũng phải coi là thiếu: dùng validation/normalization hoặc điều kiện truthiness có chủ đích.
- Default phụ thuộc permission, tenant hoặc business rule: tính ở service boundary thay vì đặt default trong expression.

## Mẹo và lưu ý

- Kiểm tra precedence khi trộn `??` với concatenation, ternary hoặc phép toán khác; thêm ngoặc để ý định rõ.
- Không dùng `??` để che typo tên key hoặc tên property; schema validation vẫn cần thiết.
- Với request Laravel, `??` không thay thế `$request->validate()`.

## API liên quan

- [`array_filter()`](./php-array-filter) — lọc giá trị, có semantics falsy khác hoàn toàn.
- [Laravel validation](https://laravel.com/docs/12.x/validation) — kiểm tra input trước khi default/consume.

## Nguồn và kiểm chứng

- [PHP manual — Comparison operators / null coalescing](https://www.php.net/manual/en/language.operators.comparison.php).
- [PHP: null coalescing assignment](https://www.php.net/manual/en/language.operators.assignment.php).
- Snippet là minh họa; cần chạy với PHP version khai báo trong project.
