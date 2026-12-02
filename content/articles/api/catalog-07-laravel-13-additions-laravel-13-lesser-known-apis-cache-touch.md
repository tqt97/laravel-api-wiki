---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-cache-touch
title: Cache::touch()
summary: "Tra cứu Cache::touch(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, cache-touch, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models]
updated: 2026-12-02
---
# Cache::touch()

## Bản chất

`Cache::touch()` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **JSON:API resources và discovery / Cache TTL và scheduler coordination**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$refreshed = Cache::touch('report:42', now()->addMinutes(10));

if (! $refreshed) {
    // Key không tồn tại hoặc store không gia hạn được TTL.
}
// Output: true khi entry hiện hữu được gia hạn; false khi không thể touch.
```

**Bản chất.** `touch()` gia hạn expiration nhưng giữ nguyên value, nhận TTL dạng giây, `DateInterval` hoặc `DateTimeInterface` tùy contract. Khác `get()` + `put()`, payload không phải đi qua application; khác `remember()`, miss không làm callback tính lại value.

**Khi dùng.** Dùng cho lease-like cache hoặc session hint cần kéo dài khi còn hoạt động. Cache không phải source of truth; cần behavior khi `false`, store timeout hoặc key bị eviction.

> [!WARNING]
> Integration test phải chứng minh ba case trên driver production: key tồn tại thì value không đổi và expiry được kéo dài, key thiếu/đã hết hạn không bị tạo lại, còn store không hỗ trợ phải trả failure theo contract. Fake trả `true` không chứng minh TTL thật đã được cập nhật.

## Khi dùng

Dùng cho lease-like cache hoặc session hint cần kéo dài khi còn hoạt động. Cache không phải source of truth; cần behavior khi `false`, store timeout hoặc key bị eviction.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [model()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model)
- [modelOrFail()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail)
- [models()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md`.
- Bài nguồn: **Các API Laravel 13 ít được chú ý**; context: **JSON:API resources và discovery / Cache TTL và scheduler coordination**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
