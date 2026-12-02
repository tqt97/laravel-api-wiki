---
id: catalog-06-first-party-packages-laravel-ai-sdk-queue
title: queue()
summary: "Tra cứu queue(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/laravel-ai-sdk.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, queue]
related: [catalog-06-first-party-packages-laravel-ai-sdk-continue-id-as-user, catalog-06-first-party-packages-laravel-ai-sdk-provider, catalog-06-first-party-packages-laravel-ai-sdk-stream]
updated: 2026-12-02
---
# queue()

## Bản chất

`queue()` là API được tách riêng từ bài **Laravel AI SDK: agents, tools và multimodal APIs**. Context nguồn: **Conversation, lịch sử và queued agent / Streaming, queue và vận hành**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$job = GenerateAnswer::dispatch($conversationId)->onQueue('ai');

return response()->json(['job_id' => $job->job?->getJobId()]);

// Output: caller nhận job/status reference; generation chạy bất đồng bộ.
```

**Bản chất.** Queue hóa generation tách latency/provider failure khỏi HTTP request. Nó đổi response contract thành trạng thái pending/running/completed/failed; không trả answer ngay.

**Khi dùng.** Dùng cho tác vụ dài hoặc cần retry. Persist job/conversation status, authorize polling endpoint và dùng idempotency key để retry không tạo duplicate tool side effect.

> [!NOTE]
> Khi kiểm tra, caller nhận status/job reference thay vì answer sync; retry phải dùng idempotency key và polling authorization.

- `stream()` phù hợp phản hồi tương tác; nếu trả stream từ route, thiết kế auth, timeout, disconnect cleanup và proxy buffering cho SSE.
- `queue()` phù hợp tác vụ dài; phản hồi bất đồng bộ cần trạng thái/job ID và polling/broadcast có authorization.
- Tool-call nhiều bước làm tăng latency, token và chi phí. Đặt giới hạn steps/tokens/timeout; ghi nhận `usage`, provider/model, latency và failover event.
- Streaming response có thể không có raw HTTP response; không phụ thuộc `$response->raw` để lấy telemetry cho mọi mode.
- Không log prompt/attachment nguyên văn mặc định. Redact PII, API key, credentials và nội dung tenant trước logging/tracing.

## Khi dùng

Dùng cho tác vụ dài hoặc cần retry. Persist job/conversation status, authorize polling endpoint và dùng idempotency key để retry không tạo duplicate tool side effect.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [continue($id, as: $user)](./catalog-06-first-party-packages-laravel-ai-sdk-continue-id-as-user)
- [provider()](./catalog-06-first-party-packages-laravel-ai-sdk-provider)
- [stream()](./catalog-06-first-party-packages-laravel-ai-sdk-stream)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/laravel-ai-sdk.md`.
- Bài nguồn: **Laravel AI SDK: agents, tools và multimodal APIs**; context: **Conversation, lịch sử và queued agent / Streaming, queue và vận hành**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
