---
id: catalog-03-queues-events-queues-and-cache-redis-funnel-name-limit-n-then
title: Redis::funnel($name)->limit($n)->then(...)
summary: "Tra cứu Redis::funnel($name)->limit($n)->then(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, redis-funnel-name-limit-n-then]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# Redis::funnel($name)->limit($n)->then(...)

## Bản chất

`Redis::funnel($name)->limit($n)->then(...)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Prefix, tags và invalidation / Atomic lock và concurrency limiter**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Redis::funnel('provider-api:'.$providerId)
    ->limit(2)
    ->then(function (): void {
        $this->callProvider();
    }, function (): void {
        $this->releaseOrRecordContention();
    });
// Output: tối đa 2 callback được phép theo limiter; nhánh thất bại xử lý contention.
```

**Bản chất.** `Redis::funnel()` biểu diễn giới hạn concurrency trên Redis; nó khác `Cache::lock()` ở chỗ cho phép nhiều slot đồng thời thay vì một owner duy nhất. Callback không chạy nếu không lấy được slot.

**Khi dùng.** Dùng để bảo vệ dependency có giới hạn đồng thời, như số request provider hoặc số tác vụ nặng theo tenant. Chọn key ổn định, shared store và failure path rõ ràng; nếu cần quota theo thời gian, cấu hình rate limiter phù hợp thay vì chỉ giới hạn slot.

> [!NOTE]
> Khi kiểm tra, tại một thời điểm chỉ có tối đa hai callback giữ slot trong điều kiện lease còn hiệu lực; store outage/timeout phải có outcome rõ thay vì treo vô hạn. `limit(2)` không đảm bảo provider chỉ nhận hai request nếu lease hết hạn; downstream vẫn cần timeout và idempotency.

| API | Ý nghĩa |
| --- | --- |
| `Cache::lock($key, $seconds)` | Tạo lease lock có owner token |
| `$lock->get($callback)` | Acquire ngay; chạy callback nếu lấy được; tự release khi callback hoàn tất |
| `$lock->block($seconds, $callback)` | Chờ hữu hạn để acquire, rồi chạy callback |
| `$lock->owner()` / `Cache::restoreLock(...)` | Chuyển owner token giữa process khi cần acquire/release có chủ đích |
| `Redis::funnel($name)->limit($n)->then(...)` | Giới hạn số callback đồng thời trên Redis |
| `WithoutOverlapping($key)` | Middleware job serialize cùng resource key |

Lease có thể hết hạn khi công việc vẫn chạy; process cũ vẫn có thể tiếp tục side effect sau khi worker khác lấy lock. Lock không phải fencing token. Với correctness quan trọng, kết hợp DB conditional update/version/unique constraint hoặc downstream fencing/idempotency.

Với middleware job `WithoutOverlapping`, mặc định key được phân biệt theo class job. Dùng `shared()` khi hai class khác nhau phải khóa cùng một tài nguyên; `dontRelease()` khi job đang trùng thực sự có thể bỏ, thay vì release làm tăng attempts. `expireAfter()` dọn lock bị bỏ lại sau crash nhưng phải lớn hơn thời lượng xử lý hợp lý; TTL ngắn có thể cho phép overlap khi job cũ vẫn chạy.

```php
public function middleware(): array
{
    return [
        (new WithoutOverlapping('provider-status:'.$this->providerId))
            ->shared()
            ->releaseAfter(30)
            ->expireAfter(180),
    ];
}
// Output: job có cùng provider-status key dùng chung lock middleware; key khác vẫn có thể chạy song song.
```

Chỉ thêm `dontRelease()` nếu bỏ job mới không làm mất một thay đổi cần xử lý; với cập nhật trạng thái, debounce/versioned latest-state job thường phù hợp hơn việc bỏ tùy tiện.

## Khi dùng

Dùng để bảo vệ dependency có giới hạn đồng thời, như số request provider hoặc số tác vụ nặng theo tenant. Chọn key ổn định, shared store và failure path rõ ràng; nếu cần quota theo thời gian, cấu hình rate limiter phù hợp thay vì chỉ giới hạn slot.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Prefix, tags và invalidation / Atomic lock và concurrency limiter**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
