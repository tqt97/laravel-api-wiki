---
id: catalog-02-http-security-authorization-and-routing-ratelimiter-for
title: RateLimiter::for()
summary: "Tra cứu RateLimiter::for(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, ratelimiter-for]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# RateLimiter::for()

## Bản chất

`RateLimiter::for()` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **`Uri` API cho URL có cấu trúc / Rate limiter HTTP**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;

RateLimiter::for('password-reset', function (Request $request) {
    $key = $request->user()?->getAuthIdentifier() ?? $request->ip();

    return [
        Limit::perMinute(5)->by('actor:'.$key),
        Limit::perHour(20)->by('destination:'.strtolower((string) $request->input('email'))),
    ];
});
// Output: route dùng throttle:password-reset phải vượt cả bucket actor và destination mới nhận 429.
```

**Bản chất.** `RateLimiter::for()` đăng ký named limiter; mỗi `Limit` tạo một bucket riêng và nhiều bucket trong mảng được kiểm tra đồng thời. Middleware `throttle:name` biến kết quả đó thành admission decision/429, không phải business quota durable.

**Khi dùng.** Dùng bucket kết hợp actor, IP, tenant hoặc destination tùy abuse model; dùng shared atomic cache store khi chạy nhiều node. Với giới hạn theo nghiệp vụ dài hạn, ghi usage ở domain store riêng thay vì dựa duy nhất vào rate limiter.

> [!NOTE]
> Test boundary reset, concurrent hit, guest/authenticated key, proxy IP và `Retry-After`. Key phải ổn định nhưng không chứa raw email/token/PII nếu cache hoặc log có thể bị đọc.

Gắn `throttle:password-reset` vào route. Nhiều Limit trong array đều phải được thỏa mãn. Tạo key tránh PII thô trong cache/log (hash email nếu cần); IP có thể sai sau proxy nếu trusted proxy không cấu hình. Store phải shared/atomic cho nhiều node nếu cần giới hạn toàn cụm.

Chỉ trust proxy IP/range thực tế đang đứng trước app và bảo đảm edge proxy ghi đè forwarded headers từ client; nếu Laravel tin header do client tự gửi, key limiter theo `$request->ip()` có thể bị xoay/giả mạo để né quota. Không dùng `trustProxies(at: '*')` nếu đường vào app cho phép bypass proxy hoặc header không được chuẩn hóa ở edge.

| API | Khi nào hữu ích | Lưu ý |
| --- | --- | --- |
| `Limit::perSecond/perMinute/perHour/perDay($n)` | Fixed window theo khoảng thời gian | Hiểu boundary/reset semantics và quota |
| `->by($key)` | Tách bucket theo actor/resource/IP | Key phải ổn định và không lộ secret |
| `->response($callback)` | Tùy response khi vượt quota | Giữ 429 contract và `Retry-After` nếu client cần |
| `->after($callback)` | Chỉ tính một số response theo kết quả | Dùng cho abuse metric như 404 enumeration; cẩn thận policy |
| `RateLimiter::tooManyAttempts`, `increment`, `availableIn` | Dùng limiter ngoài middleware | Với concurrent hits, ưu tiên atomic `increment` store và tránh check-then-increment race |

Rate limiting không thay captcha, fraud detection, password policy hay quota business. Kết hợp per-actor/per-IP/per-destination và downstream budget theo rủi ro.

Với bearer API, IP-only quota dễ chặn nhầm NAT/shared office và dễ bị xoay qua proxy/botnet. Dùng nhiều bucket đồng thời: per authenticated user/client, per token hoặc credential record, và per IP cho abuse signal; issuance/login/reset vẫn cần per-IP và per-destination. Key theo token record ID hoặc HMAC/hash ổn định, không lưu raw bearer token vào cache key/log. Token abilities giới hạn **phạm vi hành động**, rate limit giới hạn **tốc độ sử dụng** — cần cả hai khi endpoint tốn tài nguyên.

## Khi dùng

Dùng bucket kết hợp actor, IP, tenant hoặc destination tùy abuse model; dùng shared atomic cache store khi chạy nhiều node. Với giới hạn theo nghiệp vụ dài hạn, ghi usage ở domain store riêng thay vì dựa duy nhất vào rate limiter.

## Khi không dùng

Tạo key tránh PII thô trong cache/log (hash email nếu cần); IP có thể sai sau proxy nếu trusted proxy không cấu hình. Không dùng `trustProxies(at: '*')` nếu đường vào app cho phép bypass proxy hoặc header không được chuẩn hóa ở edge.

## API liên quan

- [Gate::allows($ability, $arguments)](./catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments)
- [Gate::denies(...)](./catalog-02-http-security-authorization-and-routing-gate-denies)
- [Gate::authorize(...)](./catalog-02-http-security-authorization-and-routing-gate-authorize)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/authorization-and-routing.md`.
- Bài nguồn: **Authorization, route middleware và request limits**; context: **`Uri` API cho URL có cấu trúc / Rate limiter HTTP**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
