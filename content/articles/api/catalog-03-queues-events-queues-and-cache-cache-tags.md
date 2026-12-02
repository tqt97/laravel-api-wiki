---
id: catalog-03-queues-events-queues-and-cache-cache-tags
title: Cache::tags([...])
summary: "Tra cứu Cache::tags([...]): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, cache-tags]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# Cache::tags([...])

## Bản chất

`Cache::tags([...])` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Rate-limited job / Cache read/write**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$tenantCache = Cache::tags(['tenant:'.$tenantId, 'catalog']);
$tenantCache->put('products:featured', $products, now()->addMinutes(10));

Cache::tags(['tenant:'.$tenantId, 'catalog'])->flush();
// Output: các key gắn cùng tag bị invalidated theo semantics của cache store.
```

**Bản chất.** `tags()` tạo repository có namespace invalidation theo tag; `flush()` xóa các entry thuộc tag thay vì phải biết từng key. Hỗ trợ tag phụ thuộc driver và không nên mặc định là portable giữa mọi cache backend.

**Khi dùng.** Dùng khi nhiều key cùng phụ thuộc một aggregate/version và production driver hỗ trợ tags. Nếu cần portability, dùng versioned key hoặc explicit key registry thay vì khóa kiến trúc vào tags.

> [!WARNING]
> Khi kiểm tra, flush tenant A không làm mất key của tenant B dù cùng store; tag prefix phải ổn định và driver production phải hỗ trợ tag contract. Không dùng tag quá rộng hoặc store dùng chung với ứng dụng khác nếu không kiểm soát metadata.

| API | Semantics | Lưu ý |
| --- | --- | --- |
| `Cache::get($key, $default)` | Đọc value/default | Phân biệt key thiếu với cached null nếu nghiệp vụ cần |
| `Cache::remember($key, $ttl, $callback)` | Read-through, miss thì tính và lưu | Callback có thể chạy đồng thời nhiều lần; không dùng làm exactly-once side effect |
| `Cache::rememberForever()` | Lưu không TTL | Cần invalidation chủ động |
| `Cache::add($key, $value, $ttl)` | Chỉ lưu nếu chưa tồn tại | Atomic với stores hỗ trợ contract; hữu ích làm claim đơn giản nhưng lock API có ownership rõ hơn |
| `Cache::pull($key, $default)` | Đọc rồi xóa | Không giả định atomic consume ở mọi store nếu logic correctness phụ thuộc cạnh tranh |
| `Cache::increment/decrement` | Atomic counter khi store hỗ trợ | Key lifecycle/TTL và overflow cần quản lý |
| `Cache::touch($key, $ttl)` (Laravel 13) | Gia hạn TTL key hiện hữu, trả bool | Không đọc rồi ghi lại value; store custom cần triển khai contract |
| `Cache::flexible($key, [$fresh, $stale], $callback)` | Stale-while-revalidate | Callback refresh được defer; phù hợp dữ liệu stale chấp nhận được, không dùng cho invariant tài chính/quyền |
| `Cache::memo($store)` | Memoized cache repository cho cùng request/job | Đọc key lần đầu từ backing store, lần sau lấy memory; không phải cache giữa request |
| `Cache::tags([...])` | Invalidation theo tag | Không phải mọi driver hỗ trợ tags; portability cần kiểm tra |

Cache key phải mang tenant/locale/version nếu nội dung khác nhau theo ngữ cảnh. Khi key chứa PII, băm hoặc chọn key opaque. Cân nhắc serialization policy Laravel 13: mặc định `cache.serializable_classes=false`, nên ưu tiên arrays/scalars hoặc allowlist class tối thiểu.

Khác `remember()`, `memo()` không chịu trách nhiệm tính value khi miss và cũng không tạo entry dùng chung cho request sau. Dùng `remember()` khi cần read-through persistence; dùng `memo()` khi value đã được cache và cùng execution scope chỉ cần tránh nhiều lần đọc backing store. Nếu một service mutate/forget key, phải kiểm tra memoized repository đã invalidate local value trước khi đọc lại.

Giá trị dưới 30 giây là fresh; trong khoảng stale đến 180 giây Laravel có thể trả stale ngay và defer refresh để response không chờ truy vấn tính lại. Sau ngưỡng stale phải tính lại đồng bộ. Chọn được stale window theo domain: dashboard/search facets có thể chịu stale; balance/permission/stock không. Defer không phải queue bền vững; process có thể dừng. Nếu callback đắt hoặc nhiều request đồng thời, xem lock option API hiện hành và đo stampede trên đúng cache store. Cache callback chỉ nên tạo value, không gửi email/charge hay thực hiện side effect không idempotent.

## Khi dùng

Dùng khi nhiều key cùng phụ thuộc một aggregate/version và production driver hỗ trợ tags. Nếu cần portability, dùng versioned key hoặc explicit key registry thay vì khóa kiến trúc vào tags.

## Khi không dùng

Hỗ trợ tag phụ thuộc driver và không nên mặc định là portable giữa mọi cache backend. Không dùng tag quá rộng hoặc store dùng chung với ứng dụng khác nếu không kiểm soát metadata.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Rate-limited job / Cache read/write**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
