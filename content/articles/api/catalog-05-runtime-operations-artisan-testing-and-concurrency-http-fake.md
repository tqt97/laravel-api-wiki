---
id: catalog-05-runtime-operations-artisan-testing-and-concurrency-http-fake
title: Http::fake
summary: "Tra cứu Http::fake: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, http-fake]
related: [catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call, catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue, catalog-05-runtime-operations-artisan-testing-and-concurrency-argument]
updated: 2026-12-02
---
# Http::fake

## Bản chất

`Http::fake` là API được tách riêng từ bài **Artisan, kiểm thử và Concurrency API**. Context nguồn: **Command prompts, output và isolation / Testing fakes và assertions**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Http::fake([
    'https://billing.test/*' => Http::response(['status' => 'paid'], 200),
]);

$response = Http::post('https://billing.test/invoices/42/capture');

Http::assertSent(fn ($request) => $request->url() === 'https://billing.test/invoices/42/capture');
// Output: response giả có status `paid`; không có DNS/TLS/provider side effect thật.
```

**Bản chất.** `Http::fake()` thay HTTP client response bằng pattern/closure đã khai báo. Nó kiểm tra application behavior trước response giả, không chứng minh TLS, provider schema, timeout thực hoặc network retry.

**Khi dùng.** Dùng fixture theo status/body/latency để test success, timeout, 429 và malformed response; kết hợp `preventStrayRequests()` để không lọt request ngoài ý muốn.

> [!NOTE]
> Khi kiểm tra, phải kiểm tra cả request gửi đi và nhánh xử lý response/error; fake 200 duy nhất không chứng minh contract của provider hoặc idempotency khi retry.

| API | Kiểm thử | Giới hạn |
| --- | --- | --- |
| `Bus::fake()` / `assertDispatched` | Dispatch job/command | Không chạy handler trừ khi dùng `Bus::dispatchSync` hoặc test handler riêng |
| `Queue::fake()` / `assertPushed` | Job được push tới queue | Không chứng minh worker/serialization/driver vận hành |
| `Event::fake()` / `assertDispatched` | Event phát đúng lúc/payload | Listener bị chặn; test listener riêng |
| `Notification::fake()` / `assertSentTo` | Notification orchestration | Không gọi SMS/email provider |
| `Mail::fake()` / `assertQueued` / `assertSent` | Mailable được gửi hoặc queue | Không kiểm tra deliverability/render ngoài provider |
| `$this->artisan(...)->expectsOutput()->assertExitCode(0)` | CLI contract | Prompt/IO cần khai báo expectations đầy đủ |
| `Http::preventStrayRequests()` | Chặn outbound HTTP chưa fake | Dùng cùng `Http::fake` rõ ràng cho mọi request |

```php
Queue::fake();

$this->artisan('reports:rebuild', ['--since' => '2026-01-01'])
    ->expectsOutputToContain('Đã xếp lịch')
    ->assertExitCode(0);

Queue::assertPushed(RebuildReport::class, fn (RebuildReport $job) =>
    $job->since->toDateString() === '2026-01-01'
);
// Output: assertion chỉ xác nhận payload job được push; worker không chạy trong test.
```

Laravel 13 Queue/Bus/Event/Notification fakes nhận expected-properties array; scalar được so strict và Eloquent model qua `is()`:

```php
Queue::assertPushed(SendInvoice::class, [
    'invoiceId' => $invoice->getKey(),
    'tenantId' => $tenant->getKey(),
]);
// Output: expected-properties assertion so khớp các field payload đã chỉ định.
```

Chọn array assertion cho payload rõ ràng; callback assertion hữu ích với predicate như `availableAt`, queue hoặc logic ghép. Cả hai không thay test idempotency của handler.

Trong test, command vẫn chạy phần parse/validate input thật, còn queue fake chỉ ngăn worker job thực thi. Nếu command gửi job qua `Bus` thay vì `Queue`, dùng đúng facade fake tương ứng.

Worker option `php artisan queue:work --memory=60%` (Laravel 13) nhận tỷ lệ trên PHP `memory_limit`; dùng làm recycle threshold theo container, không phải memory isolation cho job đang chạy.

## Khi dùng

Dùng fixture theo status/body/latency để test success, timeout, 429 và malformed response; kết hợp `preventStrayRequests()` để không lọt request ngoài ý muốn.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Artisan::call(...)](./catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-call)
- [Artisan::queue(...)](./catalog-05-runtime-operations-artisan-testing-and-concurrency-artisan-queue)
- [argument()](./catalog-05-runtime-operations-artisan-testing-and-concurrency-argument)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/artisan-testing-and-concurrency.md`.
- Bài nguồn: **Artisan, kiểm thử và Concurrency API**; context: **Command prompts, output và isolation / Testing fakes và assertions**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
