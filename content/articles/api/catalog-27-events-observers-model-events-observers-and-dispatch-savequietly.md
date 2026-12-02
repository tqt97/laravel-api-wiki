---
id: catalog-27-events-observers-model-events-observers-and-dispatch-savequietly
title: saveQuietly()
summary: "Tra cứu saveQuietly(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Events & Observers
language: PHP
source: Laravel Framework 13.x / api-catalog/27-events-observers/model-events-observers-and-dispatch.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, events-observers, savequietly]
related: [catalog-27-events-observers-model-events-observers-and-dispatch-creating, catalog-27-events-observers-model-events-observers-and-dispatch-created, catalog-27-events-observers-model-events-observers-and-dispatch-updating]
updated: 2026-12-02
---
# saveQuietly()

## Bản chất

`saveQuietly()` là API được tách riêng từ bài **Model events, observers và dispatch**. Context nguồn: **Model lifecycle events / Observer và quiet mode**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$user->forceFill(['last_seen_at' => now()])->saveQuietly();
// Output: UPDATE chạy nhưng model events/observer không được phát cho lần save này.
```

**Bản chất.** `saveQuietly()` chỉ tắt model event dispatch cho operation save hiện tại. Nó không tắt database trigger, không rollback external side effect và không tự tạo audit thay thế.

**Khi dùng.** Dùng trong maintenance/internal metadata khi đã có audit hoặc invalidation path khác. Không dùng trong request thường để né observer vì có thể làm stale search/cache hoặc mất compliance record.

> [!IMPORTANT]
> Khi kiểm tra, quiet save phải có replacement audit/invalidation assertion; nếu DB đổi nhưng projection/cache không đổi, đây là mất side effect có chủ đích chứ không phải tối ưu vô hại.

## Khi dùng

Dùng trong maintenance/internal metadata khi đã có audit hoặc invalidation path khác. Không dùng trong request thường để né observer vì có thể làm stale search/cache hoặc mất compliance record.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [creating](./catalog-27-events-observers-model-events-observers-and-dispatch-creating)
- [created](./catalog-27-events-observers-model-events-observers-and-dispatch-created)
- [updating](./catalog-27-events-observers-model-events-observers-and-dispatch-updating)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/27-events-observers/model-events-observers-and-dispatch.md`.
- Bài nguồn: **Model events, observers và dispatch**; context: **Model lifecycle events / Observer và quiet mode**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
