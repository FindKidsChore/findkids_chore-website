# FindKids Chore - Web Application

Chào mừng bạn đến với Repository Web của dự án **FindKids Chore**. Đây là ứng dụng quản lý dành cho nền tảng Web, được xây dựng hoàn toàn bằng **Next.js** và **Tailwind CSS**.

## 🏗 Kiến trúc Hệ thống (Architecture)

Dự án này là một ứng dụng Web độc lập (Standalone), thiết kế để cung cấp giao diện quản lý nhanh chóng, trực quan cho hệ thống FindKids Chore.

- Sử dụng framework **Next.js** (App Router) để mang lại hiệu suất tối ưu và tối ưu hóa SEO.
- Sử dụng **Tailwind CSS (v4)** để thiết kế giao diện linh hoạt, dễ dàng bảo trì và mở rộng.

## 🚀 Công nghệ sử dụng

- **Framework**: [Next.js (v16)](https://nextjs.org/)
- **UI & Styling**: [Tailwind CSS (v4)](https://tailwindcss.com/)
- **Ngôn ngữ**: TypeScript
- **Code Quality**: ESLint, Prettier, Husky & Lint-staged

## 📂 Cấu trúc thư mục

```text
.
├── src/
│   └── app/         # Chứa các Route và Page của Next.js (App Router)
├── public/          # Chứa các tệp tĩnh (hình ảnh, icon...)
├── next.config.ts   # Cấu hình Next.js
├── postcss.config.mjs # Cấu hình PostCSS cho Tailwind
└── package.json     # Cấu hình dependencies
```

## 🛠 Hướng dẫn chạy dự án (Development)

### Yêu cầu môi trường

- Node.js (>= 22)
- npm (>= 10)

### 1. Cài đặt các gói phụ thuộc

Tại thư mục gốc của dự án, mở Terminal / Command Prompt và chạy lệnh:

```bash
npm install
```

*(Lưu ý: Nếu bạn sử dụng Windows PowerShell và gặp lỗi `Execution Policies`, hãy chuyển sang dùng **Command Prompt (cmd)** hoặc **Git Bash** để chạy lệnh `npm install`).*

### 2. Cấu hình biến môi trường

Nếu dự án yêu cầu kết nối với Backend, hãy tạo file `.env.local` (dựa trên `.env.example` nếu có) và cấu hình địa chỉ API phù hợp:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### 3. Khởi chạy Ứng dụng

Khởi động server phát triển cục bộ bằng lệnh:

```bash
npm run dev
```

Sau đó, hãy mở trình duyệt và truy cập vào [http://localhost:3000](http://localhost:3000) để xem ứng dụng của bạn.

### 4. Build dự án (Production)

Để build ứng dụng sẵn sàng triển khai lên môi trường Production, chạy:

```bash
npm run build
```
Sau đó khởi chạy server production bằng:
```bash
npm run start
```
