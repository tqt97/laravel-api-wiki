---
id: catalog-06-first-party-packages-pulse-and-telescope-config-pulse-php
title: config/pulse.php
summary: "Tra cứu config/pulse.php: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/pulse-and-telescope.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, config-pulse-php]
related: [catalog-06-first-party-packages-pulse-and-telescope-telescope-filter, catalog-06-first-party-packages-pulse-and-telescope-filterbatch, catalog-06-first-party-packages-pulse-and-telescope-telescope-tag]
updated: 2026-12-02
---
# config/pulse.php

## Bản chất

`config/pulse.php` là API được tách riêng từ bài **Pulse và Telescope: observability, sampling và an toàn dữ liệu**. Context nguồn: **Chọn công cụ theo câu hỏi vận hành / Pulse: storage, ingestion và sampling**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
// config/pulse.php
'recorders' => [
    SlowJobs::class => ['sample_rate' => 0.1],
],

// Output: volume giảm theo sampling; dashboard là số liệu ước lượng, không phải audit log đầy đủ.
```

**Bản chất.** Pulse first-party storage cần MySQL, MariaDB hoặc PostgreSQL; app dùng database khác có thể cấu hình một DB riêng cho telemetry. Trên high traffic, dùng Redis ingest (Redis 6.2+ và client được hỗ trợ), chạy `pulse:work` dưới process monitor và restart graceful bằng `pulse:restart` khi deploy.

**Khi dùng.** Dùng sampling để kiểm soát ingest/storage cost, nhưng giữ recorder đầy đủ cho signal bảo mật hoặc audit cần exactness. Tách Redis ingest khỏi queue nếu burst telemetry có thể làm nghẽn workload nghiệp vụ.

> [!NOTE]
> Khi kiểm tra, sampled dashboard không được dùng làm audit count; signal security/compliance phải có recorder/retention riêng.

Pulse first-party storage cần MySQL, MariaDB hoặc PostgreSQL; app dùng database khác có thể cấu hình một DB riêng cho telemetry. Trên high traffic, dùng Redis ingest (Redis 6.2+ và client được hỗ trợ), chạy `pulse:work` dưới process monitor và restart graceful bằng `pulse:restart` khi deploy. Không dùng cùng Redis connection với queue nếu docs/kiến trúc khuyên tách để ingest spikes không tranh tài nguyên queue.

```env
PULSE_DB_CONNECTION=pulse
PULSE_INGEST_DRIVER=redis
PULSE_REDIS_CONNECTION=pulse
# Output: Pulse dùng connection `pulse` và Redis ingest riêng; sampling 0.1 giảm volume nhưng dashboard không phải audit count.
```

Sampling giảm volume nhưng dashboard sẽ hiển thị giá trị xấp xỉ (dấu `~`); không dùng sampled data cho billing, compliance count hay alert cần chính xác tuyệt đối. Chọn rate theo volume và metric, đo error bars, và giữ recorder cho exception/security event ở chế độ phù hợp với yêu cầu incident response.

Pulse trimming tự loại entry ngoài dashboard window trong quá trình ingest theo policy cấu hình; xác nhận retention thực tế và disk growth. Nếu capture Pulse lỗi, framework mặc định im lặng để telemetry không làm hỏng app request; gắn `Pulse::handleExceptionsUsing()` để phát operational signal mà không tạo log storm.

## Khi dùng

Dùng sampling để kiểm soát ingest/storage cost, nhưng giữ recorder đầy đủ cho signal bảo mật hoặc audit cần exactness. Tách Redis ingest khỏi queue nếu burst telemetry có thể làm nghẽn workload nghiệp vụ.

## Khi không dùng

Không dùng cùng Redis connection với queue nếu docs/kiến trúc khuyên tách để ingest spikes không tranh tài nguyên queue. ``` Sampling giảm volume nhưng dashboard sẽ hiển thị giá trị xấp xỉ (dấu `~`); không dùng sampled data cho billing, compliance count hay alert cần chính xác tuyệt đối.

## API liên quan

- [Telescope::filter()](./catalog-06-first-party-packages-pulse-and-telescope-telescope-filter)
- [filterBatch()](./catalog-06-first-party-packages-pulse-and-telescope-filterbatch)
- [Telescope::tag()](./catalog-06-first-party-packages-pulse-and-telescope-telescope-tag)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/pulse-and-telescope.md`.
- Bài nguồn: **Pulse và Telescope: observability, sampling và an toàn dữ liệu**; context: **Chọn công cụ theo câu hỏi vận hành / Pulse: storage, ingestion và sampling**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
