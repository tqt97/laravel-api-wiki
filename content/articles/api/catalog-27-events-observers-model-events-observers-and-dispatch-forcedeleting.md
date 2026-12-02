---
id: catalog-27-events-observers-model-events-observers-and-dispatch-forcedeleting
title: forceDeleting
summary: "Tra cứu forceDeleting: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Events & Observers
language: PHP
source: Laravel Framework 13.x / api-catalog/27-events-observers/model-events-observers-and-dispatch.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, events-observers, forcedeleting]
related: [catalog-27-events-observers-model-events-observers-and-dispatch-creating, catalog-27-events-observers-model-events-observers-and-dispatch-created, catalog-27-events-observers-model-events-observers-and-dispatch-updating]
updated: 2026-12-02
---
# forceDeleting

## Bản chất

`forceDeleting` là API được tách riêng từ bài **Model events, observers và dispatch**. Context nguồn: **Chọn đúng boundary / Model lifecycle events**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
static::trashed(function (User $user): void {
    SearchIndexIntent::record('user.trashed', $user->getKey());
});

static::forceDeleting(function (User $user): void {
    AuditLog::record('user.hard_delete_started', ['user_id' => $user->getKey()]);
});

static::forceDeleted(function (User $user): void {
    AuditLog::record('user.hard_deleted', ['user_id' => $user->getKey()]);
});
// Output: soft-delete phát trashed; hard-delete đi qua forceDeleting/forceDeleted.
```

**Bản chất.** `trashed` đánh dấu SoftDeletes đã chuyển record sang trạng thái deleted; `forceDeleting`/`forceDeleted` bao quanh thao tác xóa vật lý. Đây là lifecycle signal, không tự bảo đảm transaction commit hoặc external cleanup đã hoàn tất.

**Khi dùng.** Dùng để phân biệt policy retention, projection và audit giữa soft-delete/hard-delete. Ghi intent/outbox cho integration sau commit; không xóa object storage hay gọi provider trực tiếp trong hook trước commit.

> [!IMPORTANT]
> Khi kiểm tra, soft-delete không được bị ghi nhận như hard-delete và ngược lại; test rollback, bulk delete, `forceDelete()` và retry cleanup. Event không thay thế authorization hoặc retention policy.

## Khi dùng

Dùng để phân biệt policy retention, projection và audit giữa soft-delete/hard-delete. Ghi intent/outbox cho integration sau commit; không xóa object storage hay gọi provider trực tiếp trong hook trước commit.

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
