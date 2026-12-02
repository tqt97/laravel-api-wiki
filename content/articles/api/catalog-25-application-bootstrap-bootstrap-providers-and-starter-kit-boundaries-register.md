---
id: catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-register
title: register()
summary: "Tra cứu register(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Application Bootstrap
language: PHP
source: Laravel Framework 13.x / api-catalog/25-application-bootstrap/bootstrap-providers-and-starter-kit-boundaries.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, application-bootstrap, register]
related: [catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-application-configure, catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withproviders, catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withmiddleware]
updated: 2026-12-02
---
# register()

## Bản chất

`register()` là API được tách riêng từ bài **Bootstrap, providers và starter kit boundaries**. Context nguồn: **Application configuration / Service provider lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class PaymentsServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->mergeConfigFrom(__DIR__.'/../config/payments.php', 'payments');

        $this->app->singleton(PaymentsClient::class, function (Application $app) {
            return new PaymentsClient(
                (string) $app['config']->get('payments.base_url'),
            );
        });
    }
}

// Output: config/binding được đăng ký; chưa gọi provider network hoặc resolve request-specific user.
```

**Bản chất.** `register()` dành cho container binding và config merge trước khi provider boot. Provider khác có thể chưa register/boot, nên không assume service đã sẵn sàng ngoài dependency contract.

**Khi dùng.** Giữ register side-effect free, lazy và deterministic. Không query DB, gọi HTTP, đọc `Auth::user()` hoặc dispatch job trong register.

> [!WARNING]
> Khi kiểm tra, boot CLI/queue không có request vẫn phải hoàn tất register; test spy phải chứng minh không có DB/HTTP/job side effect trước khi service thực sự được dùng.

## Khi dùng

Giữ register side-effect free, lazy và deterministic. Không query DB, gọi HTTP, đọc `Auth::user()` hoặc dispatch job trong register.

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
