---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-updatequietly
title: updateQuietly()
summary: "Tra cứu updateQuietly(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, updatequietly]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# updateQuietly()

## Bản chất

`updateQuietly()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **Lưu graph quan hệ: `push()` và transaction boundary / Ghi yên lặng và event semantics**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$user->saveQuietly();
$user->updateQuietly(['last_seen_at' => now()]);
$post->pushQuietly();
// Output: persistence vẫn xảy ra nhưng model events/observers bị bỏ qua trong từng operation.
```

**Bản chất.** Các method `*Quietly()` tắt model event dispatcher trong scope thao tác; `pushQuietly()` áp dụng cùng ý tưởng cho graph đã load. Chúng không rollback và không làm write atomic.

**Khi dùng.** Dùng cho repair/import đã có audit hoặc cơ chế bù side effect; không dùng để né observer trong request nghiệp vụ bình thường.

> [!NOTE]
> Nếu search index, cache hoặc audit phụ thuộc observer, test phải chứng minh replacement path đã chạy; “quiet” không đồng nghĩa với “đã đồng bộ”.

## Khi dùng

Dùng cho repair/import đã có audit hoặc cơ chế bù side effect; không dùng để né observer trong request nghiệp vụ bình thường.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [whereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas)
- [with()](./catalog-01-eloquent-database-eloquent-relationships-and-state-with)
- [withWhereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-relationships-and-state.md`.
- Bài nguồn: **Eloquent: quan hệ, pivot và trạng thái model**; context: **Lưu graph quan hệ: `push()` và transaction boundary / Ghi yên lặng và event semantics**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
