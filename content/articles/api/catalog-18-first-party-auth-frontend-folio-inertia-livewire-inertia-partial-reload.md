---
id: catalog-18-first-party-auth-frontend-folio-inertia-livewire-inertia-partial-reload
title: Inertia partial reload
summary: "Tra cứu Inertia partial reload: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/folio-inertia-livewire.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, inertia-partial-reload]
related: [catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-page-discovery, catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-middleware, catalog-18-first-party-auth-frontend-folio-inertia-livewire-inertia-render]
updated: 2026-12-02
---
# Inertia partial reload

## Bản chất

`Inertia partial reload` là API được tách riêng từ bài **Folio, Inertia và Livewire lifecycle**. Context nguồn: **Folio route lifecycle / Inertia page lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```js
router.reload({ only: ['orders', 'filters'] });
// Output: client yêu cầu server trả lại một phần props; các prop khác có thể không xuất hiện trong response này.
```

**Bản chất.** Partial reload tối ưu navigation bằng cách chỉ refresh props được yêu cầu. Controller/server vẫn là nguồn quyết định; client không được giả định prop omitted là `null` hoặc đã bị xóa.

**Khi dùng.** Dùng với prop có ownership rõ và semantics merge được. Test full visit, partial reload, browser back/forward và stale filter; không dùng partial reload để né authorization hoặc giảm query mà không đo.

> [!IMPORTANT]
> Partial reload là optimization của transport, không phải cache authorization. Mỗi request vẫn phải chạy server policy.

> [!NOTE]
> Khi kiểm tra, prop bị omit phải giữ semantics “không yêu cầu refresh”, không bị coi là `null`/empty. Test reload sau khi quyền hoặc filter thay đổi để phát hiện stale UI.

## Khi dùng

Dùng với prop có ownership rõ và semantics merge được. Test full visit, partial reload, browser back/forward và stale filter; không dùng partial reload để né authorization hoặc giảm query mà không đo.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Folio page discovery](./catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-page-discovery)
- [Folio middleware()](./catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-middleware)
- [Inertia::render()](./catalog-18-first-party-auth-frontend-folio-inertia-livewire-inertia-render)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/18-first-party-auth-frontend/folio-inertia-livewire.md`.
- Bài nguồn: **Folio, Inertia và Livewire lifecycle**; context: **Folio route lifecycle / Inertia page lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
