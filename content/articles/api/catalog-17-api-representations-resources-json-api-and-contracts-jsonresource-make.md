---
id: catalog-17-api-representations-resources-json-api-and-contracts-jsonresource-make
title: JsonResource::make()
summary: "Tra cứu JsonResource::make(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / API Representations
language: PHP
source: Laravel Framework 13.x / api-catalog/17-api-representations/resources-json-api-and-contracts.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, api-representations, jsonresource-make]
related: [catalog-17-api-representations-resources-json-api-and-contracts-resource-collection, catalog-17-api-representations-resources-json-api-and-contracts-toarray, catalog-17-api-representations-resources-json-api-and-contracts-when]
updated: 2026-12-02
---
# JsonResource::make()

## Bản chất

`JsonResource::make()` là API được tách riêng từ bài **Resources, JSON:API và contract evolution**. Context nguồn: **Mô hình representation / Tạo resource và collection**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return OrderResource::make($order);
// Output: một OrderResource được chuyển thành JSON representation theo toArray().
```

**Bản chất.** `make()` tạo resource wrapper quanh một model hoặc resource object. Wrapper trì hoãn việc chuyển thành array/response cho tới khi framework serialize, nên có thể truy cập request context trong resource.

**Khi dùng.** Dùng cho endpoint trả một record và cần allowlist, conditional field, relationship hoặc top-level meta. Policy, tenant scope và query `findOrFail()` phải hoàn tất trước khi gọi `make()`.

> [!WARNING]
> Khi kiểm tra, nếu actor không có quyền xem order, query phải bị chặn trước khi `make()`; resource chỉ kiểm tra shape, không được trở thành lớp quyết định authorization.

## Khi dùng

Dùng cho endpoint trả một record và cần allowlist, conditional field, relationship hoặc top-level meta. Policy, tenant scope và query `findOrFail()` phải hoàn tất trước khi gọi `make()`.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Resource::collection()](./catalog-17-api-representations-resources-json-api-and-contracts-resource-collection)
- [toArray()](./catalog-17-api-representations-resources-json-api-and-contracts-toarray)
- [when()](./catalog-17-api-representations-resources-json-api-and-contracts-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/17-api-representations/resources-json-api-and-contracts.md`.
- Bài nguồn: **Resources, JSON:API và contract evolution**; context: **Mô hình representation / Tạo resource và collection**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
