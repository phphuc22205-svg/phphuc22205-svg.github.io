# Desktop OS & Editorial Portfolio (VI / EN)

Website Portfolio cá nhân song ngữ (**Tiếng Việt ↔ Tiếng Anh**) lấy cảm hứng từ phong cách **Desktop OS kiểu macOS** kết hợp **Swiss Editorial / Terminal** của `jordanwatkins.dev`.

## Điểm nổi bật
- **Dual-Shell Responsive:**
  - **Desktop (`>= 1024px`):** Nền lưới kỹ thuật 100×100px + crosshair, 4 thư mục kéo thả (`Work`, `Index`, `About`, `Contact`), cửa sổ kính mờ kéo thả & đổi kích thước 8 hướng (đóng / thu xuống Dock / phóng to), thanh Dock cố định ở đáy, tìm kiếm nhanh **Spotlight (`Ctrl/Cmd + K`)**, chuyển `VI / EN`, `Dark / Light`, tắt/bật `Swag` (film grain + con trỏ chuột custom).
  - **Mobile / Tablet (`< 1024px`):** Tự chuyển sang trang cuộn Editorial toàn màn hình kèm nút viên thuốc kính mờ (`≡`) mở bảng điều hướng Bottom Sheet ở đáy.
- **4 Cửa sổ cốt lõi:**
  1. **Work:** Lưới dự án có bộ lọc danh mục + trang chi tiết case study ngay trong cửa sổ.
  2. **Index:** Bảng liệt kê chuyên môn/dịch vụ theo đúng phong cách hàng ngang kẻ 1px đánh số `[01]`, `[02]` của `jordanwatkins.dev/tools`, bấm mở phạm vi bàn giao chi tiết.
  3. **About:** Dải cực quang mờ trên đầu, thẻ ảnh chân dung 3D holographic theo chuột, lưới đối tác kẻ 1px và mục FAQ đóng/mở.
  4. **Contact:** Sao chép email 1 chạm, chọn hạng mục dự án, form gửi tin nhắn và link mạng xã hội đồng bộ với Dock.

## Cách xem ngay trên máy
Nhấp đúp trực tiếp vào tệp [`index.html`](file:///c:/Users/phphu/Downloads/Portfolio%20Ph%C3%BAc/index.html) để mở trên Chrome / Edge / Safari (không cần cài đặt hay chạy build).

## Cách tự thay toàn bộ nội dung của bạn
Mở **duy nhất 1 tệp**: [`data/portfolio.config.js`](file:///c:/Users/phphu/Downloads/Portfolio%20Ph%C3%BAc/data/portfolio.config.js).
- Đổi tên, vai trò, địa điểm, email và link mạng xã hội ở mục `profile` & `socials`.
- Sửa danh sách dự án ở `work.projects` (có thể điền đường dẫn ảnh thật vào `image: "images/ten-anh.jpg"`, nếu để rỗng `""` web sẽ hiển thị đồ họa editorial tự động).
- Sửa danh sách dịch vụ/kỹ năng ở `index.categories`.
- Thêm ảnh chân dung thật vào `about.portraitImage: "images/chan-dung.jpg"`.
- Đổi ngôn ngữ/giao diện mặc định hoặc cửa sổ mở sẵn ở mục `settings`.

## Triển khai miễn phí lên mạng (10 giây)
Kéo toàn bộ thư mục dự án (có thể bỏ thư mục `_backup_old/`) thả lên [Netlify Drop](https://app.netlify.com/drop), Vercel hoặc GitHub Pages.
