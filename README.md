# FindKids Chore Web

Landing page song ngữ Việt–Anh giới thiệu ứng dụng FindKids Chore: phụ huynh giao việc, bé gửi kết quả, phụ huynh duyệt và bé tích sao đổi thưởng. Website hiện tập trung vào giới thiệu sản phẩm và trải nghiệm minh họa.

Website: [Tiếng Việt](https://finkidschore.site/vi) · [English](https://finkidschore.site/en).

## Nội dung hiện có

- Giới thiệu nhiệm vụ việc nhà, phần thưởng và sự đồng hành của gia đình.
- Khu khám phá gồm bốn tab: **Nhiệm vụ / Chores**, **Phần thưởng / Rewards**, **Huy hiệu / Badges**, **Thú cưng / Pets**.
- Tab nhiệm vụ cho phép đánh dấu để xem tiến độ minh họa; tab huy hiệu dùng hình từ dự án Mobile.
- Tab thú cưng dùng hình động **Bé Bông** từ Mobile, cho xem ba giai đoạn tương ứng chuỗi **3, 30 và 101 ngày**. Có nút tạm dừng/phát; tôn trọng cài đặt giảm chuyển động, tạm dừng khi hình ra ngoài vùng nhìn hoặc tab trình duyệt bị ẩn. Player và hình động chỉ tải khi mở tab thú cưng.
- Giao diện responsive, menu mobile, FAQ đóng/mở và điều hướng tab bằng phím mũi tên, Home, End.
- Chuyển ngôn ngữ từ menu hoặc footer về đầu trang qua `#top`.

Toàn bộ dữ liệu trong khu khám phá là minh họa, không gọi Backend để thay đổi tài khoản thật. Nút chính tải trực tiếp [APK Android](https://expo.dev/artifacts/eas/xs44ekRb6Q2wrjygeT3EEfU83YVMlIq9rqBo-v2YaO0.apk); nút phụ dẫn đến phần giới thiệu ứng dụng trên cùng trang. Link tải có ở đầu trang, menu mobile, phần kết và footer cho cả hai ngôn ngữ. Khi có bản APK mới, cập nhật `ANDROID_APK_URL` trong `src/components/landing/landing-page.tsx` và liên kết trong README này. Liên kết tải iOS sẽ được bổ sung sau. Trang Admin quản lý AI/LiveKit chưa triển khai; đề xuất được lưu trong [kế hoạch quản lý tích hợp](docs/plans/admin-integrations-management-plan.md).

## Công nghệ

- Next.js 16.5.2, App Router, React 19.2.4 và TypeScript.
- Tailwind CSS v4, CSS riêng cho landing page và font Nunito tự lưu trữ.
- Lottie Web 5.13.0 để phát hình động thú cưng.
- ESLint, Prettier, Husky, lint-staged và Commitlint.

## Chạy local

Yêu cầu **Node.js 22.x** và npm 10 trở lên. Tại thư mục Web:

```bash
npm ci
npm run dev
```

Mở [http://localhost:5572](http://localhost:5572). Đường dẫn `/` chuyển tới `/vi`; `/vi` và `/en` là hai ngôn ngữ được hỗ trợ, locale khác trả về 404.

Trên Windows, dừng server Web trước khi chạy lại `npm ci` để tránh khóa file dependency native. Nếu PowerShell chặn `npm.ps1`, có thể dùng `npm.cmd` với cùng tham số.

| Lệnh            | Chức năng                                 |
| --------------- | ----------------------------------------- |
| `npm run dev`   | Chạy server phát triển ở cổng `5572`      |
| `npm run lint`  | Kiểm tra ESLint                           |
| `npm run build` | Tạo bản production và kiểm tra TypeScript |
| `npm start`     | Chạy bản đã build ở cổng `5572`           |

Để kiểm tra bản production tại local, dừng server phát triển rồi chạy:

```bash
npm run lint
npm run build
npm start
```

## Biến môi trường

Landing page hiện **không cần Backend hoặc biến môi trường để hoạt động**. Ba tên biến đã được ghi nhận cho kế hoạch tích hợp API sau này:

| Biến          | Mục đích dự kiến, chưa được mã nguồn sử dụng                    |
| ------------- | --------------------------------------------------------------- |
| `ENV`         | Chọn Backend dev hoặc production; đề xuất quy ước `dev` / `pro` |
| `API_URL_DEV` | URL Backend phát triển/Staging                                  |
| `API_URL_PRO` | URL Backend production                                          |

Các biến này dự kiến chỉ dùng phía server Next.js. Không commit `.env`, không đặt khóa AI/LiveKit vào `NEXT_PUBLIC_*`. Chi tiết cấu hình Preview/Production nằm trong [hướng dẫn Vercel](docs/deployment/vercel.md#biến-môi-trường).

## Cấu trúc chính

```text
src/
├── app/
│   ├── (entry)/                # Route / chuyển tới /vi
│   ├── [locale]/              # Trang và metadata theo ngôn ngữ
│   └── globals.css
└── components/landing/
    ├── copy.ts                # Nội dung Việt–Anh
    ├── landing-page.tsx       # Landing page và khu khám phá
    ├── landing.css            # Giao diện và responsive
    └── pet-preview.tsx        # Hình động Bông và chọn giai đoạn
public/
├── achievements/              # Hình huy hiệu
├── brand/                     # Logo ứng dụng
├── fonts/                     # Nunito và giấy phép
├── pets/                      # Ba Lottie JSON gốc từ Mobile
└── asset-origins.json          # Nguồn và cách xử lý asset
docs/
├── deployment/vercel.md
└── plans/admin-integrations-management-plan.md
```

Nội dung sản phẩm được ghi trong [PRODUCT.md](PRODUCT.md), quy ước thiết kế trong [DESIGN.md](DESIGN.md). Các file `public/pets/*.json` được giữ nguyên từ Mobile và loại khỏi Prettier để công cụ định dạng không ghi lại asset.

## Triển khai Vercel

Repository có `vercel.json`: framework Next.js, cài dependencies bằng `HUSKY=0 npm ci`, build bằng `npm run build`. Commit `package-lock.json` cùng manifest. Dùng thư mục gốc repository làm Root Directory và giữ Output Directory mặc định của Next.js.

Vercel phục vụ qua tên miền HTTPS; cổng `5572` chỉ dành cho local, không cấu hình Vercel chạy `npm start`. Xem [hướng dẫn triển khai](docs/deployment/vercel.md) để cấu hình project và môi trường.

Sau mỗi deployment, kiểm tra `/`, `/vi`, `/en`, chuyển ngôn ngữ, menu mobile, bốn tab khám phá, hình Bông ở cả ba giai đoạn, nút tạm dừng/phát và FAQ. Kiểm tra thêm Console và hiển thị trên desktop/mobile.
