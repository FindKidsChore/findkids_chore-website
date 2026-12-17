# Triển khai FindKids Chore Web trên Vercel

## Cấu hình trong repository

- `vercel.json`: framework `nextjs`, install bằng `HUSKY=0 npm ci`, build bằng `npm run build`.
- `package.json`: Node.js `22.x`; Next.js và `eslint-config-next` được ghim ở `16.5.2`.
- `package-lock.json`: phải đưa vào Git cùng manifest để `npm ci` tái lập dependencies.
- `.vercelignore`: loại dependencies/build local, file môi trường, công cụ agent và tài liệu khỏi gói upload bằng CLI. Đây không phải cơ chế bảo vệ dữ liệu đã commit hoặc thay thế `.gitignore`.
- `.gitignore`: bỏ qua `.vercel/`, các file môi trường thật và cache TypeScript.

Next.js `16.2.9` trong scaffold ban đầu đã có cảnh báo bảo mật khi kiểm tra dependencies. Phiên bản `16.5.2` được chọn từ bản phát hành chính thức cùng major 16. Sau khi lấy thay đổi này về máy, dừng server local rồi chạy `npm ci` trước khi khởi động lại để cập nhật dependencies đang cài.

## Tạo project trên Vercel

1. Commit và push source cùng các file cấu hình, đặc biệt `package-lock.json`, lên repository Web khi đã sẵn sàng. Không commit `.env` hoặc thư mục `.vercel`.
2. Trong Vercel, chọn **Add New → Project**, rồi import repository Web.
3. **Root Directory**: chọn thư mục chứa `package.json` và `vercel.json`. Với repository Web độc lập hiện tại, dùng thư mục gốc `.`; chỉ chọn `FINDKIDS_CHORE-WEB` nếu sau này đặt dự án trong một repository cha.
4. **Framework Preset**: Next.js. Node.js dùng `22.x` theo `engines.node`.
5. Giữ **Output Directory** theo mặc định của Next.js. Không đổi thành `public`, `out`, hoặc thêm rewrite mọi đường dẫn về `/`.
6. Install/Build Command lấy từ `vercel.json`. Không cấu hình Vercel chạy `npm start` như một VPS.
7. Cài biến môi trường cần thiết ở **Project Settings → Environment Variables**, phân biệt Preview và Production.
8. Kiểm tra cấu hình rồi mới thực hiện Deploy. Việc chuẩn bị các file này không tự tạo project hay triển khai lên Vercel.

## Cổng và tên miền

- Local: `npm run dev` hoặc `npm start` dùng cổng `5572`.
- Vercel phục vụ qua URL HTTPS được cấp hoặc tên miền đã kết nối; không mở cổng public `5572`.
- `/` chuyển tới `/vi`. Hai bản landing page có đường dẫn `/vi` và `/en`; URL ngôn ngữ không hợp lệ trả về 404.

## Biến môi trường

Đã có ba biến trong `.env` của Web: `ENV`, `API_URL_PRO`, `API_URL_DEV`. Chỉ ghi nhận tên và mục đích; không đưa giá trị thật vào tài liệu hoặc `vercel.json`.

Landing page hiện tại chưa đọc các biến này để gọi Backend, nên chưa cần chúng để build trang giới thiệu. Phần kết nối API Admin vẫn là kế hoạch, xem [kế hoạch quản lý tích hợp, mục 1.1](../plans/admin-integrations-management-plan.md#11-bổ-sung-cấu-hình-môi-trường-web-ngày-17122026).

| Biến          | Quy ước dự kiến khi tích hợp API                                                                                             |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `ENV`         | `dev` chọn Backend phát triển/Staging; `pro` chọn Backend Production. Cần chốt quy ước trước khi triển khai module đọc biến. |
| `API_URL_DEV` | URL Backend dev/Staging; phải truy cập được từ Vercel nếu dùng ở Preview.                                                    |
| `API_URL_PRO` | URL HTTPS của Backend Production.                                                                                            |

Đặt biến trong Project Settings → Environment Variables theo từng scope. Dự kiến Preview dùng `ENV=dev`, Production dùng `ENV=pro`; sau khi thay đổi tạo deployment mới. Không dùng `localhost` hoặc IP LAN làm Backend đích trên Vercel và không tự fallback từ dev sang Production khi lỗi.

Ba biến này được giữ ở phía server Next.js theo kế hoạch; chưa đổi sang tên `NEXT_PUBLIC_*` hay triển khai logic lựa chọn URL trong bước cập nhật tài liệu này. Hướng đề xuất là trình duyệt gọi lớp trung gian cùng origin, Next.js chuyển tiếp tới NestJS với xác thực/phân quyền tương ứng.

Không đặt API secret của AI, LiveKit, Firebase, AWS hoặc database vào biến `NEXT_PUBLIC_*`. Trang Admin quản lý dịch vụ mới ở mức kế hoạch, chưa phải chức năng đi kèm cấu hình Vercel này.

## Kiểm tra trước và sau triển khai

```bash
npm ci
npm run lint
npm run build
```

Sau khi có deployment:

- Mở `/`, `/vi`, `/en` và một đường dẫn sai để kiểm tra redirect/404.
- Kiểm tra logo, huy hiệu, font tiếng Việt và bộ ảnh minh họa trên mobile.
- Thử nút đổi ngôn ngữ, menu mobile, tab khám phá, checkbox minh họa và FAQ.
- Kiểm tra Build Logs và lỗi trình duyệt; không chia sẻ log chứa giá trị bí mật.
- Khi bổ sung API, kiểm tra HTTPS và cấu hình CORS của Backend cho domain Web thực tế.

## Tài liệu chính thức

- [Vercel — vercel.json](https://vercel.com/docs/project-configuration/vercel-json)
- [Vercel — Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)
- [Vercel — .vercelignore](https://vercel.com/docs/deployments/vercel-ignore)
- [Next.js — release 16.5.2](https://github.com/vercel/next.js/releases/tag/v16.5.2)
