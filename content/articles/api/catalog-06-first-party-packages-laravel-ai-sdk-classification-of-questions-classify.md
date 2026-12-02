---
id: catalog-06-first-party-packages-laravel-ai-sdk-classification-of-questions-classify
title: Classification::of(...)->questions(...)->classify()
summary: "Tra cứu Classification::of(...)->questions(...)->classify(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/laravel-ai-sdk.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, classification-of-questions-classify]
related: [catalog-06-first-party-packages-laravel-ai-sdk-continue-id-as-user, catalog-06-first-party-packages-laravel-ai-sdk-provider, catalog-06-first-party-packages-laravel-ai-sdk-stream]
updated: 2026-12-02
---
# Classification::of(...)->questions(...)->classify()

## Bản chất

`Classification::of(...)->questions(...)->classify()` là API được tách riêng từ bài **Laravel AI SDK: agents, tools và multimodal APIs**. Context nguồn: **Embeddings, vector search và cache / Classification, reranking và media**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Laravel\Ai\Classification;
use Laravel\Ai\Classification\Boolean;
use Laravel\Ai\Classification\Choice;

$result = Classification::of($supportRequest)
    ->questions([
        'urgent' => new Boolean('Có cần phản hồi ngay không?', [
            'true' => 'Có dấu hiệu khẩn cấp',
            'false' => 'Không thể hiện tính khẩn cấp',
        ]),
        'department' => new Choice('Chuyển yêu cầu cho nhóm nào?', [
            'billing' => 'Hóa đơn và thanh toán',
            'technical' => 'Lỗi và tích hợp',
        ]),
    ])
    ->classify();

$urgent = $result['urgent']->isTrue(threshold: 0.85);
// Output: câu trả lời urgent chỉ được route khi schema hợp lệ và probability đạt ngưỡng 0.85.
```

**Bản chất.** `Classification::of(...)->questions(...)->classify()` trả câu trả lời typed kèm probability/score; hữu ích cho routing/moderation có ngưỡng. Classification experimental không biến probability thành sự thật hoặc authorization.

**Khi dùng.** Dùng khi cần output typed để route/moderate sau đó; validate schema và đặt threshold domain trước khi biến kết quả thành workflow hoặc notification.

> [!NOTE]
> Khi kiểm tra, output đúng schema và threshold; probability không phải sự thật tuyệt đối hay authorization decision.

## Khi dùng

Dùng khi cần output typed để route/moderate sau đó; validate schema và đặt threshold domain trước khi biến kết quả thành workflow hoặc notification.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [continue($id, as: $user)](./catalog-06-first-party-packages-laravel-ai-sdk-continue-id-as-user)
- [provider()](./catalog-06-first-party-packages-laravel-ai-sdk-provider)
- [stream()](./catalog-06-first-party-packages-laravel-ai-sdk-stream)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/laravel-ai-sdk.md`.
- Bài nguồn: **Laravel AI SDK: agents, tools và multimodal APIs**; context: **Embeddings, vector search và cache / Classification, reranking và media**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
