---
id: catalog-06-first-party-packages-laravel-ai-sdk-provider
title: provider()
summary: "Tra cứu provider(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/laravel-ai-sdk.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, provider]
related: [catalog-06-first-party-packages-laravel-ai-sdk-continue-id-as-user, catalog-06-first-party-packages-laravel-ai-sdk-stream, catalog-06-first-party-packages-laravel-ai-sdk-queue]
updated: 2026-12-02
---
# provider()

## Bản chất

`provider()` là API được tách riêng từ bài **Laravel AI SDK: agents, tools và multimodal APIs**. Context nguồn: **Tools: ranh giới quyền và human approval / Conversation, lịch sử và queued agent**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$agent = Agent::make()
    ->provider('openai')
    ->model('gpt-4.1-mini');

// Output: provider/model được resolve tại execution time, không serialize SDK client vào job.
```

**Bản chất.** Package có conversation persistence khi publish migration; trước khi tải lịch sử, luôn ràng buộc conversation với user/tenant hiện tại. Giới hạn số message, redact dữ liệu nhạy cảm, đặt retention/deletion policy, và tránh gửi toàn bộ lịch sử không cần thiết.

**Khi dùng.** Dùng để cấu hình capability, timeout, token budget và failover rõ ràng. Ghi telemetry provider/model/cost; không để model tự quyết định secret hoặc tenant scope.

> [!NOTE]
> Khi kiểm tra, provider/model được resolve ở execution time với timeout và token budget rõ; không serialize client credential vào job.

Package có conversation persistence khi publish migration; trước khi tải lịch sử, luôn ràng buộc conversation với user/tenant hiện tại. Giới hạn số message, redact dữ liệu nhạy cảm, đặt retention/deletion policy, và tránh gửi toàn bộ lịch sử không cần thiết.

Nếu tool có sẵn từ một MCP server, package `laravel/mcp` cung cấp client để discover/call tool rồi expose vào agent; xem bài Laravel MCP cho auth, client lifecycle, resources/prompts và kiểm soát SSRF.

Không nhận conversation ID từ client rồi tiếp tục vô điều kiện. Trước `continue($id, as: $user)`, kiểm tra conversation thuộc participant hiện tại bằng store contract `VerifiesConversationOwnership` (database store mặc định có `conversationBelongsTo`). Conversation được scope theo agent và participant; vẫn cần authorization theo quyền nghiệp vụ/tenant của ứng dụng. Giới hạn lịch sử/context trước khi gửi để kiểm soát token và dữ liệu.

Queued agent cần tái tạo provider trong method `provider()` nếu credential cấu hình theo user; không serialize secret hoặc SDK client trong job. Job phải idempotent và có trạng thái pending/running/failed để retry không tạo tác dụng phụ trùng.

## Khi dùng

Dùng để cấu hình capability, timeout, token budget và failover rõ ràng. Ghi telemetry provider/model/cost; không để model tự quyết định secret hoặc tenant scope.

## Khi không dùng

Giới hạn số message, redact dữ liệu nhạy cảm, đặt retention/deletion policy, và tránh gửi toàn bộ lịch sử không cần thiết. Giới hạn số message, redact dữ liệu nhạy cảm, đặt retention/deletion policy, và tránh gửi toàn bộ lịch sử không cần thiết.

## API liên quan

- [continue($id, as: $user)](./catalog-06-first-party-packages-laravel-ai-sdk-continue-id-as-user)
- [stream()](./catalog-06-first-party-packages-laravel-ai-sdk-stream)
- [queue()](./catalog-06-first-party-packages-laravel-ai-sdk-queue)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/laravel-ai-sdk.md`.
- Bài nguồn: **Laravel AI SDK: agents, tools và multimodal APIs**; context: **Tools: ranh giới quyền và human approval / Conversation, lịch sử và queued agent**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
