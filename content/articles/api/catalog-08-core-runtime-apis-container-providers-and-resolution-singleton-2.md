---
id: catalog-08-core-runtime-apis-container-providers-and-resolution-singleton-2
title: #[Singleton]
summary: "Tra cứu #[Singleton]: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/container-providers-and-resolution.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, singleton]
related: [catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-singleton]
updated: 2026-12-02
---
# #[Singleton]

## Bản chất

`#[Singleton]` là API được tách riêng từ bài **Service Container, Service Providers và dependency resolution**. Context nguồn: **Bảng tổng quan API / Binding và lifetime**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
#[Bind(StripeGateway::class)]
#[Bind(FakeGateway::class, environments: ['local', 'testing'])]
#[Singleton]
interface PaymentGateway {}
// Output: metadata khai báo implementation/lifetime theo class/interface và environment.
```

**Bản chất.** Các attribute biến metadata trên class/interface thành binding/lifetime mà container đọc khi resolution. `BindWhen` cho phép điều kiện khai báo, nhưng vẫn là chính sách binding ở application level.

**Khi dùng.** Dùng khi mapping ổn định, gần với type declaration và không cần provider ordering phức tạp. Dùng provider binding khi package cần extension point rõ hoặc nhiều implementation cạnh tranh.

> [!NOTE]
> Attribute không phải policy theo user/tenant runtime. Nếu implementation phụ thuộc request context hoặc feature flag thay đổi liên tục, inject factory/resolver và truyền context tường minh.

## Khi dùng

Dùng khi mapping ổn định, gần với type declaration và không cần provider ordering phức tạp. Dùng provider binding khi package cần extension point rõ hoặc nhiều implementation cạnh tranh.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [app(Concrete::class)](./catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class)
- [bind(Abstract::class, Concrete::class)](./catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class)
- [singleton()](./catalog-08-core-runtime-apis-container-providers-and-resolution-singleton)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/08-core-runtime-apis/container-providers-and-resolution.md`.
- Bài nguồn: **Service Container, Service Providers và dependency resolution**; context: **Bảng tổng quan API / Binding và lifetime**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
