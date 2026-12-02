---
id: catalog-27-events-observers-model-events-observers-and-dispatch-deleting
title: deleting
summary: "Tra cứu deleting: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Events & Observers
language: PHP
source: Laravel Framework 13.x / api-catalog/27-events-observers/model-events-observers-and-dispatch.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, events-observers, deleting]
related: [catalog-27-events-observers-model-events-observers-and-dispatch-creating, catalog-27-events-observers-model-events-observers-and-dispatch-created, catalog-27-events-observers-model-events-observers-and-dispatch-updating]
updated: 2026-12-02
---
# deleting

## Bản chất

`deleting` là API được tách riêng từ bài **Model events, observers và dispatch**. Context nguồn: **Chọn đúng boundary / Model lifecycle events**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
static::deleting(function (User $user): void {
    if ($user->isForceDeleting()) {
        AuditLog::record('user.hard_delete_requested', ['user_id' => $user->getKey()]);
    }
});

static::deleted(function (User $user): void {
    SearchIndexIntent::record('user.deleted', $user->getKey());
});
// Output: hook phân biệt được delete lifecycle; soft/hard delete cần được xử lý theo policy riêng.
```

**Bản chất.** `deleting` chạy trước thao tác delete và có thể chặn; `deleted` chạy sau thao tác model delete. Với `SoftDeletes`, delete thường là update `deleted_at`, không phải xóa vật lý; `isForceDeleting()` cho biết path hard delete.

**Khi dùng.** Dùng cho cleanup/invalidation gắn với lifecycle của từng model. Với dữ liệu bắt buộc audit hoặc external cleanup, ghi intent/outbox sau commit; bulk `delete()` và raw SQL cần path riêng.

> [!IMPORTANT]
> Khi kiểm tra, tách soft delete, force delete, rollback và bulk delete; không giả định mọi path đều tạo cùng event hoặc đã xóa dữ liệu vật lý. External cleanup phải retry/idempotent.

## Khi dùng

Dùng cho cleanup/invalidation gắn với lifecycle của từng model. Với dữ liệu bắt buộc audit hoặc external cleanup, ghi intent/outbox sau commit; bulk `delete()` và raw SQL cần path riêng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
