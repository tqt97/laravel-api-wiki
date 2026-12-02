---
id: catalog-08-core-runtime-apis-container-providers-and-resolution-when-needs-give
title: when()->needs()->give()
summary: "Tra cứu when()->needs()->give(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/container-providers-and-resolution.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, when-needs-give]
related: [catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-singleton]
updated: 2026-12-02
---
# when()->needs()->give()

## Bản chất

`when()->needs()->give()` là API được tách riêng từ bài **Service Container, Service Providers và dependency resolution**. Context nguồn: **Binding và lifetime / Contextual binding và service registry**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$this->app->when(InvoiceExporter::class)
    ->needs(Filesystem::class)
    ->give(fn (Application $app) => $app['filesystem']->disk('private'));

$this->app->when(PublicAssetPublisher::class)
    ->needs(Filesystem::class)
    ->give(fn (Application $app) => $app['filesystem']->disk('public'));
// Output: cùng contract Filesystem nhưng implementation/context khác theo consumer.
```

**Bản chất.** Contextual binding giải quyết cùng một dependency khác nhau theo class đang consume. Nó phù hợp compile/configuration-time selection hơn là policy runtime theo user.

**Khi dùng.** Dùng khi hai consumer có contract giống nhau nhưng cần disk, gateway hoặc timeout khác nhau. Primitive parameter cũng có thể bind theo tên.

> [!NOTE]
> Nếu điều kiện nằm trong dữ liệu request, đừng nhét user vào closure binding global; inject resolver rồi truyền context đã validate/authorize.

## Khi dùng

Dùng khi hai consumer có contract giống nhau nhưng cần disk, gateway hoặc timeout khác nhau. Primitive parameter cũng có thể bind theo tên.

## Khi không dùng

> [!NOTE] > Nếu điều kiện nằm trong dữ liệu request, đừng nhét user vào closure binding global; inject resolver rồi truyền context đã validate/authorize.

## API liên quan

- [app(Concrete::class)](./catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class)
- [bind(Abstract::class, Concrete::class)](./catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class)
- [singleton()](./catalog-08-core-runtime-apis-container-providers-and-resolution-singleton)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/08-core-runtime-apis/container-providers-and-resolution.md`.
- Bài nguồn: **Service Container, Service Providers và dependency resolution**; context: **Binding và lifetime / Contextual binding và service registry**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
