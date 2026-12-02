---
id: catalog-05-runtime-operations-octane-and-horizon-horizon-terminate
title: horizon:terminate
summary: "Tra cứu horizon:terminate: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/octane-and-horizon.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, horizon-terminate]
related: [catalog-05-runtime-operations-octane-and-horizon-octane-concurrently, catalog-05-runtime-operations-octane-and-horizon-scoped, catalog-05-runtime-operations-octane-and-horizon-octane-start]
updated: 2026-12-02
---
# horizon:terminate

## Bản chất

`horizon:terminate` là API được tách riêng từ bài **Octane và Horizon: worker sống lâu, queue supervision**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Artisan::call('horizon:terminate');
// Output: Horizon yêu cầu worker thoát mềm; process manager sẽ khởi động worker mới.
```

**Bản chất.** Horizon dừng worker hiện tại để process manager khởi động worker mới với code/config release mới.

**Khi dùng.** Dùng trong deploy để worker nạp code/config release mới. Không dùng như kill -9 hoặc như bằng chứng mọi job đang pending đã hoàn tất.

> [!IMPORTANT]
> Khi kiểm tra, worker nhận signal, hoàn tất job hiện tại theo policy rồi thoát; process manager phải khởi động worker mới và không được coi command đã chạy là proof queue đã drain.

## Khi dùng

Dùng trong deploy để worker nạp code/config release mới. Không dùng như kill -9 hoặc như bằng chứng mọi job đang pending đã hoàn tất.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Octane::concurrently](./catalog-05-runtime-operations-octane-and-horizon-octane-concurrently)
- [scoped](./catalog-05-runtime-operations-octane-and-horizon-scoped)
- [octane:start](./catalog-05-runtime-operations-octane-and-horizon-octane-start)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/octane-and-horizon.md`.
- Bài nguồn: **Octane và Horizon: worker sống lâu, queue supervision**; context: **Mục lục / Bảng tổng quan API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
