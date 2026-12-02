---
id: catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-invoicerenderer
title: InvoiceRenderer
summary: "Tra cứu InvoiceRenderer: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Frontend & Extensibility
language: PHP
source: Laravel Framework 13.x / api-catalog/13-frontend-and-extensibility/package-macros-contracts-and-prompts.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, frontend-and-extensibility, invoicerenderer]
related: [catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-macroable-macro, catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-macroable-mixin, catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-text]
updated: 2026-12-02
---
# InvoiceRenderer

## Bản chất

`InvoiceRenderer` là API được tách riêng từ bài **Macros, contracts và Laravel Prompts**. Context nguồn: **Runtime extension / Contract seam**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
interface InvoiceRenderer
{
    public function render(Invoice $invoice): RenderedInvoice;
}

final class InvoiceService
{
    public function __construct(private InvoiceRenderer $renderer) {}
}
// Output: consumer phụ thuộc capability; implementation có thể là HTML, PDF hoặc fake.
```

**Bản chất.** Interface là seam type-level giữa consumer và adapter. Signature chỉ mô tả shape; latency, retry, transaction, consistency và resource ownership phải nằm trong contract docs/test.

**Khi dùng.** Đặt contract ở phía consumer cần capability, bind implementation tại composition root và viết contract test cho mọi adapter.

> [!IMPORTANT]
> Hai implementation cùng satisfy interface vẫn có thể khác semantics. Test invariant caller thực sự dựa vào: duplicate, timeout, idempotency, encoding và failure mapping.

## Khi dùng

Đặt contract ở phía consumer cần capability, bind implementation tại composition root và viết contract test cho mọi adapter.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Macroable::macro()](./catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-macroable-macro)
- [Macroable::mixin()](./catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-macroable-mixin)
- [text()](./catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-text)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/13-frontend-and-extensibility/package-macros-contracts-and-prompts.md`.
- Bài nguồn: **Macros, contracts và Laravel Prompts**; context: **Runtime extension / Contract seam**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
