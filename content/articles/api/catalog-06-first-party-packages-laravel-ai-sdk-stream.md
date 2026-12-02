---
id: catalog-06-first-party-packages-laravel-ai-sdk-stream
title: stream()
summary: "Tra cứu stream(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/laravel-ai-sdk.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, stream]
related: [catalog-06-first-party-packages-laravel-ai-sdk-continue-id-as-user, catalog-06-first-party-packages-laravel-ai-sdk-provider, catalog-06-first-party-packages-laravel-ai-sdk-queue]
updated: 2026-12-02
---
# stream()

## Bản chất

`stream()` là API được tách riêng từ bài **Laravel AI SDK: agents, tools và multimodal APIs**. Context nguồn: **Conversation, lịch sử và queued agent / Streaming, queue và vận hành**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$stream = Agent::make()->stream('Summarize this invoice', as: $user);

foreach ($stream as $chunk) {
    echo $chunk->text;
}

// Output: client nhận partial output; disconnect có thể để generation dang dở.
```

**Bản chất.** `stream()` phát partial model output trong khi generation đang chạy. Đây không phải atomic response; output trước khi lỗi có thể đã tới client và cần UI reconcile.

**Khi dùng.** Dùng cho UX tương tác; đặt timeout, backpressure và cleanup khi client disconnect. Không đưa tool side effect vào stream mà thiếu idempotency/approval.

> [!NOTE]
> Khi kiểm tra, partial output có thể đã gửi trước disconnect/error; client phải xử lý incomplete turn và backpressure.

## Khi dùng

Dùng cho UX tương tác; đặt timeout, backpressure và cleanup khi client disconnect. Không đưa tool side effect vào stream mà thiếu idempotency/approval.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [continue($id, as: $user)](./catalog-06-first-party-packages-laravel-ai-sdk-continue-id-as-user)
- [provider()](./catalog-06-first-party-packages-laravel-ai-sdk-provider)
- [queue()](./catalog-06-first-party-packages-laravel-ai-sdk-queue)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/laravel-ai-sdk.md`.
- Bài nguồn: **Laravel AI SDK: agents, tools và multimodal APIs**; context: **Conversation, lịch sử và queued agent / Streaming, queue và vận hành**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
