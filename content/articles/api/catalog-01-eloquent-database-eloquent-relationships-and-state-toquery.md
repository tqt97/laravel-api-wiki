---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-toquery
title: toQuery()
summary: "Tra cứu toQuery(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, toquery]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# toQuery()

## Bản chất

`toQuery()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **Ghi yên lặng và event semantics / Bảng chọn nhanh**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$orders = Order::query()->whereIn('id', $orderIds)->get();
$affected = $orders->toQuery()->update(['reviewed_at' => now()]);
// Output: số row update theo điều kiện của collection; bulk update không phát event từng model.
```

**Bản chất.** `toQuery()` dựng Builder từ key của Eloquent Collection hiện tại; thao tác sau đó là bulk query và không đồng bộ state object đang giữ.

**Khi dùng.** Dùng để bulk update chính tập model đã chọn; nhớ rằng query mới không đồng bộ state của các instance đang nằm trong memory.


| `Nhu cầu` | API | Giới hạn chính |
| `---` | --- | --- |
| `Lọc cha theo con và trả đúng các con đó` | `withWhereHas` | Cùng predicate; không thay authorization |
| `Chỉ biết có con hay không` | `withExists` / `whereHas` | Boolean/exists, không trả relation rows |
| `Tổng hợp dữ liệu con` | `withCount` / `withSum`... | Aggregate theo SQL; alias/select ordering cần chú ý |
| `Thêm quan hệ pivot không gỡ quan hệ khác` | `syncWithoutDetaching` | Schema vẫn cần unique key |
| `Đặt toàn bộ tập liên kết về trạng thái mới` | `sync` | Có thể detach các liên kết bị thiếu |
| `Làm mới instance hoặc tạo snapshot mới` | `refresh` / `fresh` | Không tự ngăn stale write |
| `Kiểm tra attribute vừa đổi` | `isDirty` / `wasChanged` | Không phải history hay concurrency control |
| `Clone attributes model` | `replicate` | Không deep-copy relations |

> [!NOTE]
> Bulk update từ `toQuery()` không đồng bộ các instance đã hydrate và không chạy event như instance save.

## Khi dùng

Dùng để bulk update chính tập model đã chọn; nhớ rằng query mới không đồng bộ state của các instance đang nằm trong memory.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [whereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas)
- [with()](./catalog-01-eloquent-database-eloquent-relationships-and-state-with)
- [withWhereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-relationships-and-state.md`.
- Bài nguồn: **Eloquent: quan hệ, pivot và trạng thái model**; context: **Ghi yên lặng và event semantics / Bảng chọn nhanh**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
