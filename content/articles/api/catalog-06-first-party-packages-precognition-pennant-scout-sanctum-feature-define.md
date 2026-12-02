---
id: catalog-06-first-party-packages-precognition-pennant-scout-sanctum-feature-define
title: Feature::define()
summary: "Tra cứu Feature::define(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/precognition-pennant-scout-sanctum.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, feature-define]
related: [catalog-06-first-party-packages-precognition-pennant-scout-sanctum-withheader, catalog-06-first-party-packages-precognition-pennant-scout-sanctum-postjson, catalog-06-first-party-packages-precognition-pennant-scout-sanctum-feature-value]
updated: 2026-12-02
---
# Feature::define()

## Bản chất

`Feature::define()` là API được tách riêng từ bài **Precognition, Pennant, Scout và Sanctum**. Context nguồn: **Precognition: dùng lại validation server cho live form / Pennant: feature flag, rollout và giá trị cấu hình**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use App\Models\User;
use Illuminate\Support\Lottery;
use Laravel\Pennant\Feature;

Feature::define('new-checkout', fn (User|null $user) => match (true) {
    $user === null => false,
    $user->isInternalTeamMember() => true,
    default => Lottery::odds(1 / 100),
});

if (Feature::for($user)->active('new-checkout')) {
    // Chọn implementation mới.
}
// Output: feature resolver trả state sticky theo user scope; giá trị active không thay thế Policy/Gate.
```

**Bản chất.** Resolved value được lưu theo scope/driver; lottery không phải sampling mới ở mỗi request. Chọn scope tường minh (`User`, `Team`, tenant) để rollout sticky và tránh vô tình trộn namespace.

**Khi dùng.** Dùng `Feature::define()` để khai báo resolver và `Feature::value()` khi cần phân nhánh theo variant như `blue`/`green`; `active()` chỉ phù hợp kiểm tra enabled state.

> [!NOTE]
> Khi kiểm tra, cùng user/team nhận cùng variant trong lifecycle đã chọn; feature flag không phải authorization, và `purge()`/resolver change có thể đổi behavior hàng loạt.

## Khi dùng

Dùng `Feature::define()` để khai báo resolver và `Feature::value()` khi cần phân nhánh theo variant như `blue`/`green`; `active()` chỉ phù hợp kiểm tra enabled state.

## Khi không dùng

Chọn scope tường minh (`User`, `Team`, tenant) để rollout sticky và tránh vô tình trộn namespace.

## API liên quan

- [withHeader()](./catalog-06-first-party-packages-precognition-pennant-scout-sanctum-withheader)
- [postJson()](./catalog-06-first-party-packages-precognition-pennant-scout-sanctum-postjson)
- [Feature::value()](./catalog-06-first-party-packages-precognition-pennant-scout-sanctum-feature-value)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/precognition-pennant-scout-sanctum.md`.
- Bài nguồn: **Precognition, Pennant, Scout và Sanctum**; context: **Precognition: dùng lại validation server cho live form / Pennant: feature flag, rollout và giá trị cấu hình**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
