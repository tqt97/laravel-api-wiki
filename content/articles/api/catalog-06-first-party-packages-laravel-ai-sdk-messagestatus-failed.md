---
id: catalog-06-first-party-packages-laravel-ai-sdk-messagestatus-failed
title: MessageStatus::Failed
summary: "Tra cứu MessageStatus::Failed: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/laravel-ai-sdk.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, messagestatus-failed]
related: [catalog-06-first-party-packages-laravel-ai-sdk-continue-id-as-user, catalog-06-first-party-packages-laravel-ai-sdk-provider, catalog-06-first-party-packages-laravel-ai-sdk-stream]
updated: 2026-12-02
---
# MessageStatus::Failed

## Bản chất

`MessageStatus::Failed` là API được tách riêng từ bài **Laravel AI SDK: agents, tools và multimodal APIs**. Context nguồn: **Provider-native tools và ranh giới dữ liệu / Khôi phục conversation bị gián đoạn**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$message->status = MessageStatus::Failed;
$message->save();

// Output: turn lỗi được lưu; completed tool steps vẫn giữ để reconciliation.
```

**Bản chất.** Store đánh dấu turn lỗi là `MessageStatus::Failed` nhưng vẫn giữ các bước đã hoàn tất. Tool call không có result được gửi lại như interrupted khi tiếp tục vì SDK không thể biết tool đã chạy trước khi process/provider lỗi hay chưa.

**Khi dùng.** Dùng để biểu diễn terminal failure, không tự retry. Trước khi retry tool side effect, kiểm tra idempotency key/provider state hoặc chuyển sang manual reconciliation.

> [!NOTE]
> Khi kiểm tra, turn failed giữ completed steps; retry interrupted tool phải kiểm tra provider state trước side effect.

Store đánh dấu turn lỗi là `MessageStatus::Failed` nhưng vẫn giữ các bước đã hoàn tất. Tool call không có result được gửi lại như interrupted khi tiếp tục vì SDK không thể biết tool đã chạy trước khi process/provider lỗi hay chưa. Với tác vụ có side effect, đừng retry mù: dùng idempotency key, truy vấn trạng thái domain/reconcile trước khi chạy lại, hoặc yêu cầu người vận hành xử lý trạng thái không xác định. UI có thể đọc `$message->status`, `$message->providerToolCalls()` và `$message->toolResults()` để trình bày trạng thái, nhưng quyết định retry phải thuộc orchestration/domain layer.

## Khi dùng

Dùng để biểu diễn terminal failure, không tự retry. Trước khi retry tool side effect, kiểm tra idempotency key/provider state hoặc chuyển sang manual reconciliation.

## Khi không dùng

Với tác vụ có side effect, đừng retry mù: dùng idempotency key, truy vấn trạng thái domain/reconcile trước khi chạy lại, hoặc yêu cầu người vận hành xử lý trạng thái không xác định.

## API liên quan

- [continue($id, as: $user)](./catalog-06-first-party-packages-laravel-ai-sdk-continue-id-as-user)
- [provider()](./catalog-06-first-party-packages-laravel-ai-sdk-provider)
- [stream()](./catalog-06-first-party-packages-laravel-ai-sdk-stream)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/laravel-ai-sdk.md`.
- Bài nguồn: **Laravel AI SDK: agents, tools và multimodal APIs**; context: **Provider-native tools và ranh giới dữ liệu / Khôi phục conversation bị gián đoạn**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
