---
id: catalog-04-content-presentation-localization-and-string-apis-number-withcurrency
title: Number::withCurrency(...)
summary: "Tra cứu Number::withCurrency(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/localization-and-string-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, number-withcurrency]
related: [catalog-04-content-presentation-localization-and-string-apis-api-516, catalog-04-content-presentation-localization-and-string-apis-trans, catalog-04-content-presentation-localization-and-string-apis-app-setlocale]
updated: 2026-12-02
---
# Number::withCurrency(...)

## Bản chất

`Number::withCurrency(...)` là API được tách riêng từ bài **Localization, pluralization và String APIs**. Context nguồn: **Date/number formatting / Number locale/currency có scope**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Illuminate\Support\Number;

$label = Number::withLocale('vi_VN', fn () =>
    Number::withCurrency('VND', fn () => Number::currency(125000))
);
// Output: callback dùng locale/currency tạm thời; default trước đó được khôi phục sau callback.
```

**Bản chất.** `withLocale()` và `withCurrency()` tạm thay default của Number trong callback rồi restore state trước đó. Chúng tạo scope cho presentation setting, không đổi numeric value, currency arithmetic hoặc rounding policy của domain.

**Khi dùng.** Dùng khi một execution cần render nhiều locale/currency và muốn tránh truyền option lặp lại. Với request/job có locale từ user, ưu tiên truyền option trực tiếp hoặc bao scope thật ngắn; không giữ mutable default trong singleton/worker.

> [!WARNING]
> Khi kiểm tra, exception trong callback vẫn restore locale/currency cũ và callback kế tiếp không thừa hưởng setting của callback trước. `useLocale()`/`useCurrency()` là mutation dài hơn, phải reset ở lifecycle boundary và không được coi là thread/request isolation.

`Number::useLocale()`/`useCurrency()` đổi default dùng về sau trong process; không đặt theo user trong singleton/long-lived worker nếu không reset. `withLocale()`/`withCurrency()` chạy callback với setting tạm rồi khôi phục setting trước đó, phù hợp code có nhiều locale/currency trong cùng execution. Ưu tiên truyền `locale:`/`in:` trực tiếp vào từng API khi muốn dependency hiển thị ngay tại call site; cả hai cách đều chỉ format, không đổi currency arithmetic hay rounding policy.

## Khi dùng

Dùng khi một execution cần render nhiều locale/currency và muốn tránh truyền option lặp lại. Với request/job có locale từ user, ưu tiên truyền option trực tiếp hoặc bao scope thật ngắn; không giữ mutable default trong singleton/worker.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [__()](./catalog-04-content-presentation-localization-and-string-apis-api-516)
- [trans()](./catalog-04-content-presentation-localization-and-string-apis-trans)
- [App::setLocale(...)](./catalog-04-content-presentation-localization-and-string-apis-app-setlocale)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/localization-and-string-apis.md`.
- Bài nguồn: **Localization, pluralization và String APIs**; context: **Date/number formatting / Number locale/currency có scope**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
