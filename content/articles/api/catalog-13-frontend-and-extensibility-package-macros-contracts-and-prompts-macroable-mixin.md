---
id: catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-macroable-mixin
title: Macroable::mixin()
summary: "Tra cứu Macroable::mixin(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Frontend & Extensibility
language: PHP
source: Laravel Framework 13.x / api-catalog/13-frontend-and-extensibility/package-macros-contracts-and-prompts.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, frontend-and-extensibility, macroable-mixin]
related: [catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-macroable-macro, catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-invoicerenderer, catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-text]
updated: 2026-12-02
---
# Macroable::mixin()

## Bản chất

`Macroable::mixin()` là API được tách riêng từ bài **Macros, contracts và Laravel Prompts**. Context nguồn: **Bảng tổng quan API / Runtime extension**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class MoneyMacros
{
    public function asMinor(): Closure
    {
        return fn (Money $money): int => $money->minor;
    }
}

Money::mixin(new MoneyMacros(), replace: false);
// Output: macro từ mixin được đăng ký; method hiện hữu không bị thay với replace=false.
```

**Bản chất.** `mixin()` đăng ký nhiều macro từ public methods của object mixin. `replace` quyết định có ghi đè method/macro đã tồn tại hay không.

**Khi dùng.** Dùng khi package sở hữu một nhóm behavior liên quan và muốn đăng ký nhất quán.

> [!NOTE]
> Reflection/method visibility và replace policy là một phần contract. Contract test phải kiểm tra method nào được đăng ký và behavior khi provider boot hai lần.

## Khi dùng

Dùng khi package sở hữu một nhóm behavior liên quan và muốn đăng ký nhất quán.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Macroable::macro()](./catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-macroable-macro)
- [InvoiceRenderer](./catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-invoicerenderer)
- [text()](./catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-text)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/13-frontend-and-extensibility/package-macros-contracts-and-prompts.md`.
- Bài nguồn: **Macros, contracts và Laravel Prompts**; context: **Bảng tổng quan API / Runtime extension**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
