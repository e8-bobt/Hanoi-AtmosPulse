Hanoi AtmosPulse — gói PWA (eleventh8)

Nội dung: index.html, manifest.json, sw.js, icons/
Cách dùng: đưa cả thư mục lên hosting HTTPS (hoặc chạy localhost) rồi mở index.html bằng trình duyệt;
chọn "Cài đặt / Thêm vào màn hình chính" (iPhone: Safari > Chia sẻ > Thêm vào MH chính).
Service worker không chạy khi mở bằng file://.
Service worker chỉ lưu vỏ app, thư viện và font để mở nhanh. Dữ liệu thời tiết/không khí luôn lấy từ mạng;
mất mạng thì app báo rõ, không hiển thị số liệu cũ như thể mới.
Căn chỉnh theo iPhone 15 Pro (393×852): safe-area cho Dynamic Island và thanh home, vùng chạm >= 44pt.
Khi sửa index.html: đổi VERSION trong sw.js.
