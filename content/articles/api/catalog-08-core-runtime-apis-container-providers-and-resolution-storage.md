---
id: catalog-08-core-runtime-apis-container-providers-and-resolution-storage
title: #[Storage]
summary: "Tra cứu #[Storage]: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/container-providers-and-resolution.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, storage]
related: [catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-singleton]
updated: 2026-12-02
---
# #[Storage]

## Bản chất

`#[Storage]` là API được tách riêng từ bài **Service Container, Service Providers và dependency resolution**. Context nguồn: **Binding và lifetime / Contextual binding và service registry**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class ReportExporter
{
    public function __construct(
        #[Storage('private')] Filesystem $files,
        #[Cache('redis')] Repository $cache,
        #[DB('analytics')] Connection $analytics,
    ) {}
}
// Output: từng parameter nhận contextual service theo attribute.
```

**Bản chất.** Contextual attribute chọn binding theo consumer và parameter. Nó định tuyến disk/cache/connection, không kiểm tra quyền truy cập resource và không tự áp tenant scope.

**Khi dùng.** Dùng khi selection ổn định theo class/config. Với tenant hoặc user runtime, inject factory và authorize trước khi chọn resource.

> [!WARNING]
> Attribute chọn đúng service không đồng nghĩa dữ liệu được phép truy cập. Test cả connection/disk không tồn tại và tenant không hợp lệ ở boundary nghiệp vụ.

## Khi dùng

Dùng khi selection ổn định theo class/config. Với tenant hoặc user runtime, inject factory và authorize trước khi chọn resource.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
