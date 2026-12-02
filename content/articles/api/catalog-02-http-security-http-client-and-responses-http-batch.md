---
id: catalog-02-http-security-http-client-and-responses-http-batch
title: Http::batch()
summary: "Tra cứu Http::batch(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, http-batch]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# Http::batch()

## Bản chất

`Http::batch()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Đọc `Illuminate\Http\Client\Response` / Pooled/concurrent requests**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Illuminate\Http\Client\Batch;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Client\RequestException;
use Illuminate\Http\Client\Response;
use Illuminate\Support\Facades\Http;

$results = Http::batch(fn (Batch $batch) => [
    $batch->as('profile')->timeout(3)->get($profileUrl),
    $batch->as('limits')->timeout(3)->get($limitsUrl),
])
    ->concurrency(2)
    ->progress(function (Batch $batch, int|string $key, Response $response): void {
        // Chỉ metric/log đã lọc; không ghi raw body hay credential.
    })
    ->catch(function (
        Batch $batch,
        int|string $key,
        Response|RequestException|ConnectionException $failure,
    ): void {
        // Gắn lỗi với key để áp dụng fallback theo dependency.
    })
    ->finally(function (Batch $batch, array $results): void {

        // Cleanup/telemetry best-effort, không thực hiện side effect nghiệp vụ.
    })
    ->send();
// Output: callback theo progress/failure/finally nhận trạng thái fan-out; partial failure không rollback request đã gửi.

```

**Bản chất.** `Http::batch()` điều phối nhiều request và callback theo vòng đời fan-out; thứ tự hoàn thành không phải thứ tự khai báo.

**Khi dùng.** Dùng khi request độc lập cần xử lý song song; callback phải idempotent và không phụ thuộc thứ tự.

> [!NOTE]
> Batch không rollback request đã chạy nếu request khác thất bại; nếu cần resume/retry bền vững, dùng queue hoặc workflow có state.

`then()` là hook khi toàn bộ requests hoàn tất thành công; `catch()` nhận failure theo key, còn `finally()` chạy khi batch kết thúc. Trong callback có thể đọc `$batch->totalRequests`, `$batch->pendingRequests`, `$batch->failedRequests`, `processedRequests()`, `finished()` và `hasFailures()` để phát metric. Đặt `concurrency()` theo quota và tổng deadline, không chỉ theo số request. Sau khi `send()` bắt đầu, không thể thêm request vào batch; tạo batch mới khi cần chạy tập request khác. Laravel HTTP Client mặc định không ném exception chỉ vì status 4xx/5xx, nên kiểm tra `Response::failed()` hoặc chọn `throw()` ở boundary phù hợp. Batch không rollback request đã chạy nếu request khác thất bại, không chia sẻ transaction và không đảm bảo durability; dùng queue/workflow có lưu trạng thái nếu cần resume/retry bền vững.

## Khi dùng

Dùng khi request độc lập cần xử lý song song; callback phải idempotent và không phụ thuộc thứ tự.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Đọc `Illuminate\Http\Client\Response` / Pooled/concurrent requests**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
