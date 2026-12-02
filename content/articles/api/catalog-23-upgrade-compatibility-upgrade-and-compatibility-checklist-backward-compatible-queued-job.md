---
id: catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-backward-compatible-queued-job
title: Backward-compatible queued job
summary: "Tra cứu Backward-compatible queued job: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Upgrade & Compatibility
language: PHP
source: Laravel Framework 13.x / api-catalog/23-upgrade-compatibility/upgrade-and-compatibility-checklist.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, upgrade-compatibility, backward-compatible-queued-job]
related: [catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-check-platform-reqs, catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-validate-strict, catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-php-artisan-migrate-pretend]
updated: 2026-12-02
---
# Backward-compatible queued job

## Bản chất

`Backward-compatible queued job` là API được tách riêng từ bài **Upgrade và compatibility checklist**. Context nguồn: **Schema và release artifact / Worker và rollout**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class RebuildInvoice implements ShouldQueue
{
    public function __construct(
        public int $invoiceId,
        public ?string $format = null,
    ) {}

    public function handle(): void
    {
        $format = $this->format ?? 'legacy';
        InvoiceRenderer::for($format)->render($this->invoiceId);
    }
}

// Output: worker mới vẫn đọc payload cũ thiếu format trong thời gian overlap.
```

**Bản chất.** Queue payload là serialized contract giữa producer và worker, có thể tồn tại lâu hơn một release. Đổi namespace/class/property type hoặc xóa default có thể làm old payload fail unserialize/handle.

**Khi dùng.** Dùng scalar IDs, optional fields với default, tolerant reader và versioned payload khi cần. Tránh serialize raw model/closure; giữ compatibility code cho tới khi queue drain và retry/dead-letter đã được xử lý.

> [!IMPORTANT]
> Khi kiểm tra, deserialize payload được tạo bởi release cũ, chạy bằng worker mới và ngược lại trong staging; test retry/dead-letter vì chỉ happy path không chứng minh compatibility.

## Khi dùng

Dùng scalar IDs, optional fields với default, tolerant reader và versioned payload khi cần. Tránh serialize raw model/closure; giữ compatibility code cho tới khi queue drain và retry/dead-letter đã được xử lý.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [composer check-platform-reqs](./catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-check-platform-reqs)
- [composer validate --strict](./catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-validate-strict)
- [php artisan migrate --pretend](./catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-php-artisan-migrate-pretend)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/23-upgrade-compatibility/upgrade-and-compatibility-checklist.md`.
- Bài nguồn: **Upgrade và compatibility checklist**; context: **Schema và release artifact / Worker và rollout**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
