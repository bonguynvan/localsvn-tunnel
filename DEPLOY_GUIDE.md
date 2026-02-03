# 🚀 LocalSVN Gateway: Stratégie Triển Khai 0 ĐỒNG

Bản hướng dẫn này không chỉ giúp bạn dựng Server, mà còn cung cấp **chiến thuật "Săn Credit"** để vận hành hệ thống hạ tầng Edge Network miễn phí bằng nguồn lực của các ông lớn (AWS, FPT, Viettel).

---

## 🟢 Step 0: Săn "Nhiên Liệu" (Cloud Credits)
Đừng vội nạp tiền! Hãy tận dụng các gói hỗ trợ Startup/Developer.

### 📍 Option A: Tốc độ Việt Nam (FPT Cloud / Viettel IDC)
*Phù hợp: Cần độ trễ cực thấp (<10ms).*
- **Cách làm**: Liên hệ chương trình Startup của FPT/Viettel.
- **Lợi ích**: Cấp Dashboard có sẵn vài triệu VNĐ.
- **Cấu hình mục tiêu**: 4 CPU, 8GB RAM (thay vì gói thấp nhất).

### 📍 Option B: Global & Dễ Duyệt (AWS Activate Founders)
*Phù hợp: Quy mô lớn, dễ xin.*
- **Cách làm**: Đăng ký **AWS Activate Founders**.
- **Mục tiêu**: Nhận $1,000 credit 👉 Mở EC2 (Ubuntu 22.04) tại Region **Singapore**.

### 💼 Bản Kế Hoạch "Xin Tiền" (The Pitch)
Khi điền form đăng ký, hãy sử dụng nội dung "chuẩn chỉnh" sau để tăng tỷ lệ duyệt qua vòng thẩm định của AI và con người:

> **Project Name:** LocalSVN Gateway - AI Powered Edge Tunneling
>
> **Description:** Chúng tôi xây dựng một hạ tầng kết nối biên (Edge Connectivity) giúp các nhà phát triển tại Việt Nam kiểm thử các ứng dụng Webhook và IoT trong môi trường local với độ trễ thấp. Hệ thống tích hợp AI để giám sát lưu lượng và ngăn chặn mã độc thực thi qua tunnel.
>
> **Why we need credits:** Chúng tôi cần tài nguyên Compute (VPS) và Network Bandwidth lớn để duy trì các node kết nối ổn định trên toàn quốc.

---

## 🟡 Step 1: Hạ Tầng Chuyên Nghiệp (Để Giữ Credit)
Các nhà cung cấp sẽ audit định kỳ. Hãy chứng minh bạn là "Real User" chứ không phải "Miner":

1. **DNS chuẩn chỉnh**: Dùng Cloudflare quản lý domain `mylocalsvn.com`.
   - Record A `@` -> IP VPS
   - Record A `*` -> IP VPS
2. **Setup Monitoring**: Kích hoạt **AWS CloudWatch** (nếu dùng AWS) để theo dõi traffic. Đây là bằng chứng thép để xin thêm $5,000 credit tiếp theo ("Tôi có 500 connections/ngày...").

---

## 🟠 Step 2: Cài Đặt VPS (Docker)
SSH vào VPS (quyền root) và cài Docker:
```bash
apt update && apt upgrade -y
curl -fsSL https://get.docker.com | sh
```

---

## 🔴 Step 3: Run Gateway (Optimized)
Chúng ta sẽ thêm giới hạn tài nguyên (`--memory`, `--cpus`) để tránh VPS bị treo hoặc bị flagged do dùng quá lố.

### 1. Tạo Config
```bash
mkdir -p /etc/frps && nano /etc/frps/frps.toml
```
Dán nội dung sau:
```toml
bindPort = 7000
vhostHTTPPort = 80
vhostHTTPSPort = 443
auth.method = "token"
auth.token = "SECRET_HANDSHAKE_TOKEN" # Update token này vào Code Client của bạn

# Dashboard Monitoring (Quan trọng để chụp ảnh báo cáo xin Credit)
webServer.addr = "0.0.0.0"
webServer.port = 7500
webServer.user = "admin"
webServer.password = "admin123"
```

### 2. Chạy Docker (Safe Mode)
```bash
# Thêm giới hạn tài nguyên để Server không bị sập (tránh bị Cloud khóa tài khoản)
docker run --restart=always --network host -d \
  --memory="400m" --cpus="0.5" \
  -v /etc/frps/frps.toml:/etc/frps/frps.toml \
  --name frps fatedier/frps:v0.67.0
```

---

## 🔵 Step 4: Cập Nhật Client & Verify
1. Cập nhật `core/main.go` với domain của bạn.
2. Build lại `localsvn.exe`.
3. Truy cập Dashboard Admin: `http://<VPS-IP>:7500` để chụp ảnh báo cáo tiến độ cho nhà tài trợ!

---
*Mẹo cuối: Dùng domain `localsvn.com` dựng một Landing Page đơn giản giới thiệu về "Giải pháp cho Dev Việt" và dùng email `admin@localsvn.com` để gửi đơn thì tỷ lệ duyệt >90%.*
