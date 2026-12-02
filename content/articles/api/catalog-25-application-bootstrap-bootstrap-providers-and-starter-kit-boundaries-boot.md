---
id: catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-boot
title: boot()
summary: "Tra cứu boot(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Application Bootstrap
language: PHP
source: Laravel Framework 13.x / api-catalog/25-application-bootstrap/bootstrap-providers-and-starter-kit-boundaries.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, application-bootstrap, boot]
related: [catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-application-configure, catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withproviders, catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withmiddleware]
updated: 2026-12-02
---
# boot()

## Bản chất

`boot()` là API được tách riêng từ bài **Bootstrap, providers và starter kit boundaries**. Context nguồn: **Application configuration / Service provider lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class PaymentsServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        $this->publishes([
            __DIR__.'/../config/payments.php' => config_path('payments.php'),
        ], 'payments-config');
    }
}

// Output: hook chạy sau provider registration; publish/configuration hook không assume HTTP request.
```

**Bản chất.** `boot()` chạy sau các provider đã register, phù hợp route/macro/event/view/migration/publish registration. Nó vẫn có thể chạy khi app boot cho CLI/queue, không chỉ browser.

**Khi dùng.** Dùng dependency đã biết và giữ boot nhanh. Nếu cần request-specific work, đăng ký middleware/listener/job thay vì chạy một lần ở provider boot.

> [!NOTE]
> Khi kiểm tra, `boot()` phải chạy được trong web, CLI, queue và test bootstrap; code phụ thuộc `request()`/`Auth::user()` phải nằm ở request boundary, không ở provider lifecycle.

## Khi dùng

Dùng dependency đã biết và giữ boot nhanh. Nếu cần request-specific work, đăng ký middleware/listener/job thay vì chạy một lần ở provider boot.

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
