---
id: catalog-06-first-party-packages-laravel-ai-sdk-continue-id-as-user
title: continue($id, as: $user)
summary: "Tra cứu continue($id, as: $user): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/laravel-ai-sdk.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, continue-id-as-user]
related: [catalog-06-first-party-packages-laravel-ai-sdk-provider, catalog-06-first-party-packages-laravel-ai-sdk-stream, catalog-06-first-party-packages-laravel-ai-sdk-queue]
updated: 2026-12-02
---
# continue($id, as: $user)

## Bản chất

`continue($id, as: $user)` là API được tách riêng từ bài **Laravel AI SDK: agents, tools và multimodal APIs**. Context nguồn: **Tools: ranh giới quyền và human approval / Conversation, lịch sử và queued agent**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$conversation = Agent::continue($conversationId, as: $user);

// Output: history được khôi phục trong participant scope đã chỉ định.
```

**Bản chất.** `provider()` chọn adapter/model để agent khởi tạo ở execution time; nó định tuyến capability và budget tới provider, không tải conversation history hoặc tự bảo vệ tenant/credential.

**Khi dùng.** Authorize conversation theo user/tenant trước khi gọi, giới hạn history/token và redact dữ liệu. Không nhận ID từ client rồi tiếp tục vô điều kiện.

> [!NOTE]
> Khi kiểm tra, conversation chỉ được load khi `$user` sở hữu đúng tenant; history vượt budget hoặc ID ngoài scope phải bị từ chối.

## Khi dùng

Authorize conversation theo user/tenant trước khi gọi, giới hạn history/token và redact dữ liệu. Không nhận ID từ client rồi tiếp tục vô điều kiện.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [provider()](./catalog-06-first-party-packages-laravel-ai-sdk-provider)
- [stream()](./catalog-06-first-party-packages-laravel-ai-sdk-stream)
- [queue()](./catalog-06-first-party-packages-laravel-ai-sdk-queue)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/laravel-ai-sdk.md`.
- Bài nguồn: **Laravel AI SDK: agents, tools và multimodal APIs**; context: **Tools: ranh giới quyền và human approval / Conversation, lịch sử và queued agent**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
