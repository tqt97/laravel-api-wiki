---
id: catalog-27-events-observers-model-events-observers-and-dispatch-model-observe
title: Model::observe()
summary: "Tra cứu Model::observe(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Events & Observers
language: PHP
source: Laravel Framework 13.x / api-catalog/27-events-observers/model-events-observers-and-dispatch.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, events-observers, model-observe]
related: [catalog-27-events-observers-model-events-observers-and-dispatch-creating, catalog-27-events-observers-model-events-observers-and-dispatch-created, catalog-27-events-observers-model-events-observers-and-dispatch-updating]
updated: 2026-12-02
---
# Model::observe()

## Bản chất

`Model::observe()` là API được tách riêng từ bài **Model events, observers và dispatch**. Context nguồn: **Model lifecycle events / Observer và quiet mode**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class UserObserver
{
    public function created(User $user): void
    {
        SearchIndexIntent::record('user.created', $user->getKey());
    }
}

User::observe(UserObserver::class);
// Output: observer được đăng ký cho User lifecycle trong application process hiện tại.
```

**Bản chất.** `observe()` map các method tên lifecycle vào model events. Registration nên nằm ở provider boot deterministic; gọi lặp trong request/test có thể đăng ký side effect lặp.

**Khi dùng.** Dùng để tách hook khỏi model lớn và test observer riêng. Observer không phải authorization layer; không tự biết caller có quyền tạo/sửa model và không nên resolve request-specific mutable state từ singleton.

> [!WARNING]
> Khi kiểm tra, boot application/test nhiều lần không được nhân đôi listener. Nếu một create tạo hai audit/index event, registration đang không deterministic hoặc bị gọi lặp.

## Khi dùng

Dùng để tách hook khỏi model lớn và test observer riêng. Observer không phải authorization layer; không tự biết caller có quyền tạo/sửa model và không nên resolve request-specific mutable state từ singleton.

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
