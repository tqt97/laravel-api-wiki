---
id: catalog-02-http-security-validation-and-requests-after
title: after()
summary: "Tra cứu after(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/validation-and-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, after]
related: [catalog-02-http-security-validation-and-requests-request, catalog-02-http-security-validation-and-requests-validator-make-data-rules, catalog-02-http-security-validation-and-requests-passes]
updated: 2026-12-02
---
# after()

## Bản chất

`after()` là API được tách riêng từ bài **Validation, Form Request và dữ liệu đầu vào**. Context nguồn: **`sometimes`, `nullable`, `present`, `prohibited` / Rules nâng cao**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\Validator;

$validator = Validator::make($data, [
    'starts_at' => ['required', 'date'],
    'ends_at' => ['required', 'date'],
]);

$validator->after(function ($validator): void {
    if ($validator->errors()->isNotEmpty()) {
        return;
    }

    $startsAt = CarbonImmutable::parse($validator->getData()['starts_at']);
    $endsAt = CarbonImmutable::parse($validator->getData()['ends_at']);

    if ($endsAt->lessThanOrEqualTo($startsAt)) {
        $validator->errors()->add('ends_at', 'Thời điểm kết thúc phải sau thời điểm bắt đầu.');
    }
});
// Output: errors() chứa lỗi ends_at nếu invariant liên trường bị vi phạm.
```

**Bản chất.** `after()` thêm lỗi sau rule cơ bản; callback không được ghi dữ liệu vì validation failure không rollback side effect.

**Khi dùng.** Dùng cho invariant liên field cần error gắn đúng attribute, ví dụ tổng dòng bằng tổng hóa đơn. Callback chỉ nên đọc validated context và thêm lỗi; transaction/write vẫn thuộc service.

> [!NOTE]
> Test khi field nền thiếu/sai và khi nhiều lỗi cùng xảy ra. Không gọi payment, gửi mail hoặc ghi DB trong `after()` vì validator có thể fail sau đó.

| API/rule | Trường hợp |
| --- | --- |
| `Rule::enum(Status::class)` | Backed enum allowlist thay vì tự viết `in:` |
| `Rule::when($condition, $then, $else)` | Quy tắc có điều kiện theo trạng thái/context |
| `Rule::forEach($callback)` | Rules cho từng phần tử mảng; callback nhận value và attribute name đã expand |
| `Rule::unique(...)->ignore($model)` | Unique validation khi update; chỉ truyền model lấy từ DB, tuyệt đối không truyền ID ignore do client kiểm soát |
| `Rule::exists(...)->where(...)` | Kiểm tra bản ghi liên quan có thêm scope, ví dụ tenant |
| `distinct:strict` | Phát hiện phần tử duplicate trong array theo so sánh strict |
| `list` | Xác nhận array có key liên tiếp từ 0; khác associative object |
| `required_array_keys:a,b` | Yêu cầu các key cụ thể bên trong array |
| `after()` / `after:date` | Ràng buộc ngày giữa các field |
| `numeric:strict` | Chỉ nhận int/float, không nhận numeric string |

`unique`/`exists` rule có thể truy vấn database nhưng vẫn có race giữa validation và write. Unique/FK/check constraints phải bảo vệ invariant bền vững.

Laravel 13 bổ sung Rule builder cho nhiều rule vốn hay viết dưới dạng chuỗi; IDE có thể gợi ý tham số và giảm lỗi cú pháp:

```php
use Illuminate\Validation\Rule;

$rules = [
    'name' => ['required', Rule::regex('/^[A-Za-z ]+$/')],
    'phone' => [Rule::requiredWith('email'), 'string', 'max:30'],
    'accepted_terms' => [Rule::acceptedIf('account_type', 'business')],
    'timezone' => [Rule::timezone()],
];
// Output: rules được tạo bằng fluent Rule objects; validator vẫn quyết định pass/fail khi được chạy.
```

Builder tăng khả năng khám phá nhưng không làm rule semantics “an toàn hơn” tự động. Kiểm tra regex trên Unicode/locale phù hợp, xác định giá trị tham chiếu cho conditional rule, và dùng `Rule::enum`/allowlist nếu miền giá trị hữu hạn. Chuỗi rule vẫn hợp lệ khi cần cấu hình động hoặc tương thích version cũ.

## Khi dùng

Dùng cho invariant liên field cần error gắn đúng attribute, ví dụ tổng dòng bằng tổng hóa đơn. Callback chỉ nên đọc validated context và thêm lỗi; transaction/write vẫn thuộc service.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Request](./catalog-02-http-security-validation-and-requests-request)
- [Validator::make($data, $rules)](./catalog-02-http-security-validation-and-requests-validator-make-data-rules)
- [passes()](./catalog-02-http-security-validation-and-requests-passes)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/validation-and-requests.md`.
- Bài nguồn: **Validation, Form Request và dữ liệu đầu vào**; context: **`sometimes`, `nullable`, `present`, `prohibited` / Rules nâng cao**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
