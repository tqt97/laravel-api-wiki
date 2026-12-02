---
id: catalog-04-content-presentation-localization-and-string-apis-str-random
title: Str::random(...)
summary: "Tra cứu Str::random(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/localization-and-string-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, str-random]
related: [catalog-04-content-presentation-localization-and-string-apis-api-516, catalog-04-content-presentation-localization-and-string-apis-trans, catalog-04-content-presentation-localization-and-string-apis-app-setlocale]
updated: 2026-12-02
---
# Str::random(...)

## Bản chất

`Str::random(...)` là API được tách riêng từ bài **Localization, pluralization và String APIs**. Context nguồn: **Number locale/currency có scope / String helpers và fluent `Str::of()`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$publicCode = Str::random(12);
// Output: một chuỗi random dài 12 ký tự; value chưa có expiry hoặc uniqueness guarantee.
```

**Bản chất.** `Str::random()` tạo một chuỗi random dùng cho mã hoặc identifier hiển thị. API chỉ tạo value; nó không cấp expiry, uniqueness database, hashing-at-rest hay authorization.

**Khi dùng.** Dùng cho mã ngắn hạn hoặc candidate identifier sau khi bổ sung collision check, expiry và rate limit. Với bearer token hoặc secret dài hạn, lưu hash và thiết kế revoke/consume policy riêng.

> [!WARNING]
> Khi kiểm tra, hai lần tạo không trả cùng value trong test không deterministic, nhưng database vẫn phải bắt collision. Không ghi value vào log/URL/exception và không coi độ dài random là bằng chứng đã có expiry hoặc authorization.

## Khi dùng

Dùng cho mã ngắn hạn hoặc candidate identifier sau khi bổ sung collision check, expiry và rate limit. Với bearer token hoặc secret dài hạn, lưu hash và thiết kế revoke/consume policy riêng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [__()](./catalog-04-content-presentation-localization-and-string-apis-api-516)
- [trans()](./catalog-04-content-presentation-localization-and-string-apis-trans)
- [App::setLocale(...)](./catalog-04-content-presentation-localization-and-string-apis-app-setlocale)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/localization-and-string-apis.md`.
- Bài nguồn: **Localization, pluralization và String APIs**; context: **Number locale/currency có scope / String helpers và fluent `Str::of()`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
