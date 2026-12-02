---
id: catalog-03-queues-events-queues-and-cache-uniquefor
title: #[UniqueFor]
summary: "Tra cứu #[UniqueFor]: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, uniquefor]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# #[UniqueFor]

## Bản chất

`#[UniqueFor]` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Payload job, model serialization và missing model / Retry, timeout và uniqueness**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
#[Tries(5)]
#[Backoff([10, 60, 300])]
#[Timeout(45)]
#[RetryFor(15 * 60)]
#[UniqueFor(10 * 60)]
final class SyncProviderOrder implements ShouldQueue, ShouldBeUnique
{
    public function handle(): void
    {
        // sync với provider bằng idempotency key.
    }
}
// Output: retry/timeout/uniqueness policy được khai báo tại class thay vì rải ở worker config/caller.
```

**Bản chất.** Attributes gom policy queue vào job class: `Tries` giới hạn attempt, `Backoff` đặt delay, `Timeout` giới hạn runtime, `RetryFor` giới hạn cửa sổ retry và `UniqueFor` giới hạn thời gian unique lock. Chúng là metadata policy, không làm side effect transactional hoặc exactly-once.

**Khi dùng.** Dùng khi policy thuộc về loại job và cần review ngay cạnh handler. Chọn tổng retry window nhỏ hơn business deadline, timeout nhỏ hơn broker visibility và unique window phù hợp với thời gian cần gộp duplicate.

> [!WARNING]
> Không trộn nhiều nguồn policy mà không kiểm tra precedence giữa attribute, method/property và worker config. Test exception, timeout, release, unique dispatch và worker redelivery; mỗi side effect vẫn cần idempotency.

| Cơ chế | Bảo vệ điều gì | Không bảo vệ điều gì |
| --- | --- | --- |
| `$tries` / `#[Tries]` | Giới hạn attempt | Attempt có thể bị tiêu thụ do release/timeout/middleware; không chỉ là số lần `handle()` bắt đầu |
| `backoff()` / `#[Backoff]` | Thời gian trước lần retry tiếp | Không tự thêm jitter/deadline theo mọi cấu hình |
| `retryUntil()` / `#[RetryFor]` | Giới hạn cửa sổ thời gian thử | `retryUntil` có precedence theo docs khi cùng khai báo |
| `#[Timeout]`, `#[FailOnTimeout]` | Worker timeout/fail behavior | Phải nhỏ hơn queue visibility/`retry_after` phù hợp; xử lý side effect dở dang |
| `ShouldBeUnique` | Chặn dispatch trùng khi lock còn giữ | Không chặn handler duplicate do redelivery/lock expiry; không áp dụng mọi batch semantics |
| `ShouldBeUniqueUntilProcessing` | Giữ unique đến lúc bắt đầu xử lý | Không serial hóa các handler đang chạy đồng thời sau điểm unlock |
| `WithoutOverlapping($key)` | Hạn chế xử lý job cùng key chồng thời gian | Lock expiry/crash và idempotency vẫn cần xử lý |
| `RateLimited($limiter)` | Giới hạn lượt job theo limiter | Release có thể tiêu tốn attempts; cấu hình tries/backoff phù hợp |
| `ThrottlesExceptions` | Giảm retry dồn khi dependency lỗi | Không thay circuit breaker/domain fallback toàn hệ thống |
| `#[DebounceFor(...)]` | Chỉ giữ dispatch mới nhất trong cửa sổ debounce | Loại trừ `ShouldBeUnique`; thay đổi semantics “mỗi command đều được xử lý” |

Queue backend/cache driver và cluster topology quyết định lock atomic. Unique lock trên `array` hoặc file store cục bộ thường không được chia sẻ giữa container; production worker phải dùng cache backend chung phù hợp. Handler vẫn cần idempotency và side effect provider cần idempotency key/reconciliation.

## Khi dùng

Dùng khi policy thuộc về loại job và cần review ngay cạnh handler. Chọn tổng retry window nhỏ hơn business deadline, timeout nhỏ hơn broker visibility và unique window phù hợp với thời gian cần gộp duplicate.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Payload job, model serialization và missing model / Retry, timeout và uniqueness**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
