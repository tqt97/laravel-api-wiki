---
id: catalog-06-first-party-packages-precognition-pennant-scout-sanctum-feature-unless
title: Feature::unless()
summary: "Tra cứu Feature::unless(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/precognition-pennant-scout-sanctum.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, feature-unless]
related: [catalog-06-first-party-packages-precognition-pennant-scout-sanctum-withheader, catalog-06-first-party-packages-precognition-pennant-scout-sanctum-postjson, catalog-06-first-party-packages-precognition-pennant-scout-sanctum-feature-define]
updated: 2026-12-02
---
# Feature::unless()

## Bản chất

`Feature::unless()` là API được tách riêng từ bài **Precognition, Pennant, Scout và Sanctum**. Context nguồn: **Precognition: dùng lại validation server cho live form / Pennant: feature flag, rollout và giá trị cấu hình**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Feature::when('new-checkout',
    fn () => $checkout->useNewFlow(),
    fn () => $checkout->useLegacyFlow(),
);
// Output: đúng một closure được chọn theo resolved feature state; flag không tự authorize mutation.
```

**Bản chất.** `when()` chạy nhánh truthy của feature; `unless()` chạy nhánh ngược lại. Resolver/storage scope có thể làm state persistent hoặc cached, nên callback không phải random sampling mỗi lần.

**Khi dùng.** Dùng để chọn implementation nhỏ, có fallback rõ và dễ xóa sau rollout. Không đặt payment/authorization side effect trong callback chỉ vì flag active.

> [!NOTE]
> Khi kiểm tra, false/true/variant path được test riêng và rollout thay đổi không làm mất backward compatibility; flag vẫn phải đi sau Policy/Gate nếu liên quan quyền.

Resolved value được lưu theo scope/driver; lottery không phải sampling mới ở mỗi request. Chọn scope tường minh (`User`, `Team`, tenant) để rollout sticky và tránh vô tình trộn namespace. Nếu scope có thể `null` trong job/CLI/guest route, khai báo nullable và quyết định rõ behavior.

- Dùng `Feature::for($team)->active(...)` để kiểm tra tenant; `Feature::globally()` cho switch toàn ứng dụng.
- Feature flag là release/experiment control, không phải authorization. Dùng Policy/Gate để quyết định user có quyền.
- Giá trị phong phú (ví dụ `blue`, `green`, `control`) hỗ trợ A/B config; `active()` xem giá trị khác `false` là active. So sánh giá trị bằng `Feature::value()` khi cần phân nhánh variant.
- Sau rollout, dọn code flag cũ và dữ liệu persistent. Flag tồn tại lâu làm tăng nhánh code và khó kiểm thử.
- `before()` cho class-based feature có thể override stored value trong request; dùng làm kill switch có chủ đích, hiểu thứ tự override và cache/storage.
- Khi kiểm tra flag theo từng scope trong loop với database driver, dùng `Feature::for($scopes)->load([...])`/`loadMissing([...])` để tránh một query mỗi scope. In-memory cache là theo request/process scope chứ không loại bỏ bulk query nếu mỗi scope khác nhau.
- `Feature::forget()` xóa giá trị đã lưu để resolver tính lại; `Feature::purge()` xóa toàn bộ record của feature. Khi đổi cách resolve/đổi tên feature, cân nhắc purge có kế hoạch; thao tác này làm scope quay về giá trị resolver và có thể đổi hành vi cùng lúc cho nhiều user.

```php
Feature::for($users)->load(['new-checkout']);

foreach ($users as $user) {
    if (Feature::for($user)->active('new-checkout')) {
        // Không phát sinh một lần đọc storage riêng cho từng user.
    }
}
// Output: feature values được preload cho collection; vòng lặp không đọc storage riêng cho từng user.
```

## Khi dùng

Dùng để chọn implementation nhỏ, có fallback rõ và dễ xóa sau rollout. Không đặt payment/authorization side effect trong callback chỉ vì flag active.

## Khi không dùng

Chọn scope tường minh (`User`, `Team`, tenant) để rollout sticky và tránh vô tình trộn namespace. - Khi kiểm tra flag theo từng scope trong loop với database driver, dùng `Feature::for($scopes)->load([...])`/`loadMissing([...])` để tránh một query mỗi scope.

## API liên quan

- [withHeader()](./catalog-06-first-party-packages-precognition-pennant-scout-sanctum-withheader)
- [postJson()](./catalog-06-first-party-packages-precognition-pennant-scout-sanctum-postjson)
- [Feature::define()](./catalog-06-first-party-packages-precognition-pennant-scout-sanctum-feature-define)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/precognition-pennant-scout-sanctum.md`.
- Bài nguồn: **Precognition, Pennant, Scout và Sanctum**; context: **Precognition: dùng lại validation server cho live form / Pennant: feature flag, rollout và giá trị cấu hình**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
