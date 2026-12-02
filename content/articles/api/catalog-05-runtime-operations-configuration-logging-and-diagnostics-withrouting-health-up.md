---
id: catalog-05-runtime-operations-configuration-logging-and-diagnostics-withrouting-health-up
title: withRouting(health: '/up')
summary: "Tra cứu withRouting(health: '/up'): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/configuration-logging-and-diagnostics.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, withrouting-health-up]
related: [catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-withcontext, catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-sharecontext, catalog-05-runtime-operations-configuration-logging-and-diagnostics-withexceptions]
updated: 2026-12-02
---
# withRouting(health: '/up')

## Bản chất

`withRouting(health: '/up')` là API được tách riêng từ bài **Configuration, Logging và chẩn đoán**. Context nguồn: **Cache, logging và production diagnosis / Health route: liveness và readiness**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(web: __DIR__.'/../routes/web.php', health: '/up')
    ->create();

use Illuminate\Foundation\Events\DiagnosingHealth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Event;

public function boot(): void
{
    Event::listen(DiagnosingHealth::class, function (): void {
        DB::select('select 1');
    });
}
// Output: health route `/up` được đăng ký; dependency checks bổ sung qua DiagnosingHealth.
```

**Bản chất.** Laravel đăng ký `/up` mặc định qua `withRouting(health: '/up')`. Route trả `200` nếu ứng dụng boot không có exception; Laravel phát event `DiagnosingHealth` để ứng dụng thêm kiểm tra dependency.

**Khi dùng.** Dùng làm liveness probe mặc định; thêm dependency check tối thiểu cho readiness khi orchestration cần biết DB/broker có sẵn.

> [!NOTE]
> Khi kiểm tra, probe trả 200 khi boot/dependency check thành công và lỗi khi check bắt buộc throw; không đưa exception detail, DSN hoặc credential vào response health.

Probe này làm `/up` gần với **readiness** hơn: DB lỗi thì exception khiến probe thất bại. Nếu nền tảng cần **liveness** để quyết định restart process, chỉ kiểm tra app boot thường an toàn hơn; DB down không nhất thiết có nghĩa PHP process bị kẹt. Tránh check đồng bộ nhiều dependency chậm trên mọi probe: đặt timeout thấp, chỉ kiểm tra dependency thiết yếu, và để monitor có timeout/backoff để probe không khuếch đại sự cố. Không trả thông tin exception/credential ra response.

`/up` không tự xác nhận queue đang tiêu thụ, scheduler đang chạy, replica đang bắt kịp hay một luồng nghiệp vụ hoàn tất. Theo dõi worker/queue và SLO riêng; bảo vệ route nếu môi trường yêu cầu endpoint nội bộ, đồng thời bảo đảm load balancer/orchestrator vẫn truy cập được.

## Khi dùng

Dùng làm liveness probe mặc định; thêm dependency check tối thiểu cho readiness khi orchestration cần biết DB/broker có sẵn.

## Khi không dùng

Tránh check đồng bộ nhiều dependency chậm trên mọi probe: đặt timeout thấp, chỉ kiểm tra dependency thiết yếu, và để monitor có timeout/backoff để probe không khuếch đại sự cố.

## API liên quan

- [Log::withContext(...)](./catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-withcontext)
- [Log::shareContext(...)](./catalog-05-runtime-operations-configuration-logging-and-diagnostics-log-sharecontext)
- [withExceptions(...)](./catalog-05-runtime-operations-configuration-logging-and-diagnostics-withexceptions)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/configuration-logging-and-diagnostics.md`.
- Bài nguồn: **Configuration, Logging và chẩn đoán**; context: **Cache, logging và production diagnosis / Health route: liveness và readiness**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
