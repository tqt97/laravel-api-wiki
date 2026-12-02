---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-wantsmarkdown
title: wantsMarkdown()
summary: "Tra cứu wantsMarkdown(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, wantsmarkdown, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models]
updated: 2026-12-02
---
# wantsMarkdown()

## Bản chất

`wantsMarkdown()` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **Resolve model và parse input trong Form Request / HTTP QUERY và Markdown negotiation**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = $request->wantsMarkdown()
    ? response()->markdown($article->markdown, headers: ['Vary' => 'Accept'])
    : response()->view('articles.show', ['article' => $article]);

// Accept: text/markdown, text/html => Output: Content-Type text/markdown.
// Accept: text/html => Output: fallback Content-Type text/html.
```

**Bản chất.** `wantsMarkdown()` đọc thứ tự ưu tiên trong `Accept` và trả `true` khi Markdown là representation được ưu tiên. Nó không parse Markdown, không kiểm tra quyền và không quyết định client render an toàn.

**Khi dùng.** Dùng để chọn representation chính khi endpoint công bố Markdown cùng fallback HTML/JSON. Response thay đổi theo `Accept` phải có `Vary: Accept` nếu đi qua shared cache.

> [!NOTE]
> Khi kiểm tra, phải kiểm tra cả `Content-Type` lẫn body với header có nhiều media type/q-value. `wantsMarkdown() === true` chỉ có ý nghĩa sau khi authorization đã pass.

## Khi dùng

Dùng để chọn representation chính khi endpoint công bố Markdown cùng fallback HTML/JSON. Response thay đổi theo `Accept` phải có `Vary: Accept` nếu đi qua shared cache.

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
