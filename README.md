# Next.js Invoice Auth (`k20-day48-nextjs-invoice-auth`)

Ứng dụng quản lý hóa đơn và khách hàng sử dụng Next.js App Router, Neon Postgres, Server Actions có xử lý lỗi, Accessibility và xác thực bằng Session cookie (`jose`).

- **Bản deploy Vercel:** https://k20-day48-nextjs-invoice-auth-o19h.vercel.app

## 1. Cài đặt

Clone repository và cài đặt các gói phụ thuộc bằng `pnpm`:

```bash
git clone https://github.com/SonCryptoz/k20-day48-nextjs-invoice-auth.git
cd k20-day48-nextjs-invoice-auth
pnpm install
```

## 2. Cấu hình Database Neon

1. Tạo database Neon Postgres và chạy file `db.sql` (schema 4 khách hàng và 12 hóa đơn mẫu).
2. File `db.sql` đã chứa toàn bộ schema, dữ liệu hóa đơn/khách hàng mẫu và tài khoản mẫu. Chỉ cần chạy toàn bộ file trong Neon SQL Editor.

Nếu muốn chạy riêng các lệnh nâng cấp cột `invoices.id` sang `UUID` trên một database đã tồn tại, dùng:

```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
ALTER TABLE invoices ALTER COLUMN id DROP DEFAULT;
ALTER TABLE invoices ALTER COLUMN id TYPE UUID USING uuid_generate_v4();
ALTER TABLE invoices ALTER COLUMN id SET DEFAULT uuid_generate_v4();
```

3. Tạo file `.env.local` ở thư mục gốc dự án với hai biến môi trường sau (không đẩy `.env.local` lên GitHub):
   - `DATABASE_URL`
   - `SESSION_SECRET`

Khi deploy lên Vercel, khai báo cùng hai biến môi trường `DATABASE_URL` và `SESSION_SECRET` trong phần Environment Variables của project.

## 3. Chạy ứng dụng

```bash
pnpm dev
```

Mở trình duyệt tại `http://localhost:3000`.

## 4. Tài khoản mẫu để đăng nhập

- **Email:** `user@nextmail.com`
- **Mật khẩu:** `123456`
