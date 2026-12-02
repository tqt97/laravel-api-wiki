---
id: catalog-06-first-party-packages-precognition-pennant-scout-sanctum-withheader
title: withHeader()
summary: "Tra cứu withHeader(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/precognition-pennant-scout-sanctum.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, withheader]
related: [catalog-06-first-party-packages-precognition-pennant-scout-sanctum-postjson, catalog-06-first-party-packages-precognition-pennant-scout-sanctum-feature-define, catalog-06-first-party-packages-precognition-pennant-scout-sanctum-feature-value]
updated: 2026-12-02
---
# withHeader()

## Bản chất

`withHeader()` là API được tách riêng từ bài **Precognition, Pennant, Scout và Sanctum**. Context nguồn: **Bảng tổng quan API / Precognition: dùng lại validation server cho live form**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = $this->withHeader('Precognition', 'true')
    ->postJson('/users', ['email' => 'new@example.test']);
// Output: validation response trả field errors trước submit; controller action không chạy.
```

**Bản chất.** Precognition request chạy middleware/Form Request validation nhưng dừng trước controller action. Nó là feedback UX, không phải reservation, authorization decision cuối hoặc transaction.

**Khi dùng.** Dùng cho live validation với cùng server rules; bỏ qua upload/side effect tốn kém ở precognitive branch và submit lại toàn bộ payload thật.

> [!WARNING]
> Khi kiểm tra, request precognitive không tạo row/email/counter nhưng submit thật vẫn validate và authorize lại; rate-limit endpoint để mỗi keystroke không tạo tải bất thường.

Precognition cho frontend gửi request kiểm tra trước khi submit thật, dùng Form Request/rules hiện có thay vì sao chép logic validation sang JavaScript. Request này đi qua toàn bộ route middleware và resolve controller dependencies/Form Request, nhưng không gọi controller action. Vì vậy, middleware và constructor/dependency không được giả định rằng request đã submit thành công; mọi side effect phải nhận biết precognitive request.

```php
use App\Http\Requests\StoreUserRequest;
use Illuminate\Foundation\Http\Middleware\HandlePrecognitiveRequests;

Route::post('/users', StoreUserController::class)
    ->middleware(HandlePrecognitiveRequests::class);
// Output: precognitive request được middleware nhận diện; validation chạy nhưng StoreUserController không tạo user.
```

Frontend cần helper phù hợp Vue/React/Alpine hoặc gửi header/protocol đúng theo tài liệu. Form Request có thể phân biệt precognitive request để bỏ qua rule tốn kém khi chỉ cần feedback sớm:

```php
public function rules(): array
{
    return [
        'password' => [
            'required',
            $this->isPrecognitive()
                ? Password::min(8)
                : Password::min(8)->uncompromised(),
        ],
        'avatar' => [
            ...($this->isPrecognitive() ? [] : ['required']),
            'image',
            'max:5120',
        ],
    ];
}
// Output: precognitive request bỏ uncompromised/upload requirement tốn kém; submit thật vẫn chạy đầy đủ rule.
```

- Mặc định file không được upload/validate trong precognitive request để tránh tải đi tải lại; chỉ bắt buộc ở submit thật nếu flow cần.
- Audit middleware side effects trên route: analytics, counter, quota, audit/write không nên bị tính như submit hoàn tất. Dùng `$request->isPrecognitive()` ở middleware nghiệp vụ khi cần bỏ qua.
- Live validation vẫn là UX; server phải validate và authorize lại request submit thật. Rate limit/autocomplete remote rules để tránh mỗi keystroke tạo tải lớn.
- Precognition có thể chỉ validate một tập field được gửi lên; rule cross-field vẫn cần đủ dữ liệu liên quan và phải kiểm tra lại toàn bộ payload khi submit. Không dùng kết quả precognition làm reservation/unique lock cho username, inventory hay giá vì trạng thái có thể đổi trước lần submit.

## Khi dùng

Dùng cho live validation với cùng server rules; bỏ qua upload/side effect tốn kém ở precognitive branch và submit lại toàn bộ payload thật.

## Khi không dùng

``` - Mặc định file không được upload/validate trong precognitive request để tránh tải đi tải lại; chỉ bắt buộc ở submit thật nếu flow cần. - Audit middleware side effects trên route: analytics, counter, quota, audit/write không nên bị tính như submit hoàn tất.

## API liên quan

- [postJson()](./catalog-06-first-party-packages-precognition-pennant-scout-sanctum-postjson)
- [Feature::define()](./catalog-06-first-party-packages-precognition-pennant-scout-sanctum-feature-define)
- [Feature::value()](./catalog-06-first-party-packages-precognition-pennant-scout-sanctum-feature-value)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/precognition-pennant-scout-sanctum.md`.
- Bài nguồn: **Precognition, Pennant, Scout và Sanctum**; context: **Bảng tổng quan API / Precognition: dùng lại validation server cho live form**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
