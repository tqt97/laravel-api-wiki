---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-acceptsmarkdown
title: acceptsMarkdown()
summary: "Tra cứu acceptsMarkdown(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, acceptsmarkdown, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models]
updated: 2026-12-02
---
# acceptsMarkdown()

## Bản chất

`acceptsMarkdown()` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **Resolve model và parse input trong Form Request / HTTP QUERY và Markdown negotiation**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
if ($request->acceptsMarkdown() && $article->hasMarkdownExport()) {
    return response()->markdown($article->markdown, headers: ['Vary' => 'Accept']);
}

return response()->json(['message' => 'Markdown representation is unavailable']);
// Output: true chỉ nghĩa là client chấp nhận text/markdown; không nghĩa Markdown là format ưu tiên.
```

**Bản chất.** `acceptsMarkdown()` kiểm tra capability của client trong `Accept`; khác `wantsMarkdown()`, nó không trả lời format nào được ưu tiên nhất. Đây là negotiation input, không phải permission.

**Khi dùng.** Dùng khi Markdown là capability phụ, ví dụ export hoặc link download, và server còn quyết định schema/fallback theo policy. Nếu cần chọn một representation theo q-value, chọn `wantsMarkdown()`.

> [!WARNING]
> Với `Accept: text/html, text/markdown;q=0.5`, `acceptsMarkdown()` có thể true nhưng không nên được chọn Markdown làm format chính. Đây là negative case bắt buộc trong test negotiation.

## Khi dùng

Dùng khi Markdown là capability phụ, ví dụ export hoặc link download, và server còn quyết định schema/fallback theo policy. Nếu cần chọn một representation theo q-value, chọn `wantsMarkdown()`.

## Khi không dùng

> [!WARNING] > Với `Accept: text/html, text/markdown;q=0.5`, `acceptsMarkdown()` có thể true nhưng không nên được chọn Markdown làm format chính.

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
