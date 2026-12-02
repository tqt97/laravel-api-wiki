---
id: catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-deferrableprovider-provides
title: DeferrableProvider::provides()
summary: "Tra cứu DeferrableProvider::provides(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Application Bootstrap
language: PHP
source: Laravel Framework 13.x / api-catalog/25-application-bootstrap/bootstrap-providers-and-starter-kit-boundaries.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, application-bootstrap, deferrableprovider-provides]
related: [catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-application-configure, catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withproviders, catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withmiddleware]
updated: 2026-12-02
---
# DeferrableProvider::provides()

## Bản chất

`DeferrableProvider::provides()` là API được tách riêng từ bài **Bootstrap, providers và starter kit boundaries**. Context nguồn: **Application configuration / Service provider lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class PaymentsServiceProvider extends ServiceProvider implements DeferrableProvider
{
    public function provides(): array
    {
        return [PaymentsClient::class];
    }
}

// Output: provider chỉ được load khi container cần PaymentsClient; provides() phải liệt kê đúng binding.
```

**Bản chất.** Deferred provider trì hoãn provider load cho tới khi một service binding được resolve. `provides()` là index của lazy-loading contract, không phải danh sách class “có thể” được provider dùng.

**Khi dùng.** Dùng cho provider nặng/ít được gọi, bảo đảm mọi binding public đều được liệt kê và test cả resolve/non-resolve path. Không defer provider có boot side effect bắt buộc ở mọi request.

> [!IMPORTANT]
> Khi kiểm tra, resolve từng binding public phải trigger đúng provider; path không resolve provider không được chạy side effect bắt buộc. `provides()` thiếu token phải tạo lỗi rõ tại resolve, không fail ngẫu nhiên ở runtime.

## Khi dùng

Dùng cho provider nặng/ít được gọi, bảo đảm mọi binding public đều được liệt kê và test cả resolve/non-resolve path. Không defer provider có boot side effect bắt buộc ở mọi request.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Application::configure()](./catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-application-configure)
- [withProviders()](./catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withproviders)
- [withMiddleware()](./catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withmiddleware)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/25-application-bootstrap/bootstrap-providers-and-starter-kit-boundaries.md`.
- Bài nguồn: **Bootstrap, providers và starter kit boundaries**; context: **Application configuration / Service provider lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
