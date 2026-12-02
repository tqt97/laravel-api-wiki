---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-response-markdown
title: response()->markdown()
summary: "Tra cứu response()->markdown(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, response-markdown, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models]
updated: 2026-12-02
---
# response()->markdown()

## Bản chất

`response()->markdown()` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **Resolve model và parse input trong Form Request / HTTP QUERY và Markdown negotiation**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return response()->markdown(
    content: $article->markdown,
    status: 200,
    headers: ['Vary' => 'Accept'],
);
// Output: HTTP 200 với Content-Type text/markdown; charset=UTF-8 và body là chuỗi Markdown.
```

**Bản chất.** Response factory đóng gói Markdown với status và headers tùy chọn. Nó không chuyển Markdown thành HTML, không escape link/image và không sanitize HTML có thể được nhúng.

**Khi dùng.** Dùng khi contract public công bố media type `text/markdown`. Không dùng nó như security boundary cho nội dung người dùng; bước render sang HTML phải có sanitizer phù hợp.

> [!IMPORTANT]
> Test phải kiểm tra `Content-Type`, status và cache variation. Nếu Markdown do user authoring, sanitize ở renderer/consumer boundary; negotiation không thay thế CSP, escaping hoặc authorization.

## Khi dùng

Dùng khi contract public công bố media type `text/markdown`. Không dùng nó như security boundary cho nội dung người dùng; bước render sang HTML phải có sanitizer phù hợp.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [model()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model)
- [modelOrFail()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail)
- [models()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md`.
- Bài nguồn: **Các API Laravel 13 ít được chú ý**; context: **Resolve model và parse input trong Form Request / HTTP QUERY và Markdown negotiation**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
