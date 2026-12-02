---
id: catalog-06-first-party-packages-laravel-ai-sdk-collection-rerank
title: Collection::rerank(...)
summary: "Tra cứu Collection::rerank(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/laravel-ai-sdk.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, collection-rerank]
related: [catalog-06-first-party-packages-laravel-ai-sdk-continue-id-as-user, catalog-06-first-party-packages-laravel-ai-sdk-provider, catalog-06-first-party-packages-laravel-ai-sdk-stream]
updated: 2026-12-02
---
# Collection::rerank(...)

## Bản chất

`Collection::rerank(...)` là API được tách riêng từ bài **Laravel AI SDK: agents, tools và multimodal APIs**. Context nguồn: **Embeddings, vector search và cache / Classification, reranking và media**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$candidates = $retriever->search($query, limit: 50);
$ranked = $candidates->rerank($query, limit: 8);
// Output: candidates được sắp xếp lại theo relevance score; tenant filter vẫn phải chạy trước.
```

**Bản chất.** `Collection::rerank()` gọi model reranker trên tập candidates đã retrieval để đổi thứ tự theo relevance. Nó không tự search toàn corpus, filter authorization hoặc bảo đảm score tuyệt đối.

**Khi dùng.** Dùng sau retrieval để cải thiện top-k với candidate set bounded. Lọc tenant/permission trước, giới hạn candidate count và đo provider latency/cost.

> [!NOTE]
> Khi kiểm tra, thứ tự candidate thay đổi theo score nhưng tenant/authorization filter đã chạy trước rerank.

SDK còn có `Image::of(...)->generate()`, audio generation/transcription, multimodal attachments, file stores và provider vector stores. Năng lực phụ thuộc provider/model; xử lý output như untrusted content, kiểm tra file/URL và lưu ở storage có ACL. Gọi media API có chi phí/latency cao; queue hóa tác vụ dài, giới hạn bytes/duration, và không cho input user tùy ý tải URL nội bộ.

## Khi dùng

Dùng sau retrieval để cải thiện top-k với candidate set bounded. Lọc tenant/permission trước, giới hạn candidate count và đo provider latency/cost.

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
