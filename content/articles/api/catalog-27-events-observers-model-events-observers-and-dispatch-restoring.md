---
id: catalog-27-events-observers-model-events-observers-and-dispatch-restoring
title: restoring
summary: "Tra cứu restoring: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Events & Observers
language: PHP
source: Laravel Framework 13.x / api-catalog/27-events-observers/model-events-observers-and-dispatch.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, events-observers, restoring]
related: [catalog-27-events-observers-model-events-observers-and-dispatch-creating, catalog-27-events-observers-model-events-observers-and-dispatch-created, catalog-27-events-observers-model-events-observers-and-dispatch-updating]
updated: 2026-12-02
---
# restoring

## Bản chất

`restoring` là API được tách riêng từ bài **Model events, observers và dispatch**. Context nguồn: **Chọn đúng boundary / Model lifecycle events**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
static::restoring(function (Post $post): void {
    if (! $post->restored_by) {
        throw new DomainException('restore actor is required');
    }
});

static::restored(function (Post $post): void {
    SearchIndexIntent::record('post.restored', $post->getKey());
});

$post->restored_by = $actorId; // set after authorization, before restore()
$post->restore();
// Output: deleted_at được khôi phục về null; restoring chạy trước và restored sau persistence.
```

**Bản chất.** `restoring`/`restored` là lifecycle riêng của model dùng `SoftDeletes`; chúng bao quanh việc đưa record trở lại trạng thái active. `restored` không tự authorize người khôi phục và không đảm bảo search/index đã cập nhật.

**Khi dùng.** Dùng để kiểm tra policy, cập nhật projection hoặc ghi intent khi restore từng model. Authorization phải chạy trước `restore()`; nếu restore hàng loạt, xác định rõ query path có hydrate model hay cần phát intent riêng.

> [!WARNING]
> Khi kiểm tra, user không có quyền không được restore; rollback không được để projection ngoài DB tưởng record đã active. Test single restore, bulk restore và model không dùng `SoftDeletes` với error contract rõ.

## Khi dùng

Dùng để kiểm tra policy, cập nhật projection hoặc ghi intent khi restore từng model. Authorization phải chạy trước `restore()`; nếu restore hàng loạt, xác định rõ query path có hydrate model hay cần phát intent riêng.

## Khi không dùng

Test single restore, bulk restore và model không dùng `SoftDeletes` với error contract rõ.

## API liên quan

- [creating](./catalog-27-events-observers-model-events-observers-and-dispatch-creating)
- [created](./catalog-27-events-observers-model-events-observers-and-dispatch-created)
- [updating](./catalog-27-events-observers-model-events-observers-and-dispatch-updating)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/27-events-observers/model-events-observers-and-dispatch.md`.
- Bài nguồn: **Model events, observers và dispatch**; context: **Chọn đúng boundary / Model lifecycle events**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
