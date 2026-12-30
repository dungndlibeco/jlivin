# Jlivin

Website Jlivin (Next.js), chạy bằng Docker ở cổng 4567. Dữ liệu lưu bằng SQLite ngay trên máy chủ, không cần dịch vụ ngoài.

## Chạy lần đầu

```sh
git clone https://github.com/dungndlibeco/jlivin.git
cd jlivin
docker compose up -d --build
```

Mở `http://<ip-máy-chủ>:4567`, hoặc trỏ Cloudflare Tunnel về `http://localhost:4567`.

## Trang quản trị `/admin`

Tạo file `.env` trong thư mục này với một dòng, rồi chạy `docker compose up -d`:

```
ADMIN_ACCESS_KEY=mat-khau-quan-tri-cua-ban
```

Chưa đặt mật khẩu thì web vẫn chạy, chỉ trang quản trị bị khóa. File `.env` không được commit.

## Cập nhật

- Windows: chạy `update.bat`.
- Linux: `git pull --ff-only && docker compose up -d --build`

## Dữ liệu và sao lưu

Nội dung, tài khoản, mã thành viên và ảnh tải lên nằm trong volume Docker `jlivin-data`, không mất khi cập nhật. **Không chạy `docker compose down -v`** vì lệnh đó xóa toàn bộ dữ liệu.

```sh
docker compose stop
docker compose cp web:/app/data ./data
docker compose start
```

Khách đăng nhập bằng email và mật khẩu; email không được xác minh. Khách quên mật khẩu thì vào `/admin` → Thành viên → Cấp mật khẩu mới.
