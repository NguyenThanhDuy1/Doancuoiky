# 2611 Bookstore

Website bán sách/truyện và ebook dạng demo, thiết kế độc lập với FAHASA, phù hợp triển khai trên GitHub Pages.

## Chạy thử

Mở `index.html` bằng trình duyệt hoặc bật GitHub Pages cho thư mục dự án. Website dùng HTML, CSS và JavaScript thuần, không cần cài thư viện.

## Tính năng

- Tám sản phẩm mẫu với bìa minh họa CSS, không tải ảnh bìa có bản quyền từ website khác.
- Tìm kiếm, lọc theo danh mục, sắp xếp, xem chi tiết và lưu yêu thích.
- Giỏ hàng có cập nhật số lượng và đặt đơn hàng mô phỏng.
- Đăng ký, đăng nhập và đổi mật khẩu demo.
- Biểu mẫu góp ý lưu trên trình duyệt.
- Giao diện responsive, hiệu ứng chuyển động nhẹ và hỗ trợ `prefers-reduced-motion`.

## Lưu ý

Website chỉ là bài tập front-end. Sản phẩm, giỏ hàng, tài khoản demo, góp ý và đơn hàng được lưu trong `localStorage` của trình duyệt hiện tại. Dữ liệu có thể bị xóa hoặc sửa, không đồng bộ giữa thiết bị và không an toàn để lưu mật khẩu thật. Đơn hàng không được gửi tới cửa hàng; không có thanh toán hay backend.

Thông tin email và số điện thoại trong trang liên hệ sẽ hiển thị công khai khi xuất bản. Hãy thay bằng thông tin phù hợp trước khi đưa lên GitHub Pages nếu không muốn công khai thông tin cá nhân.

## Chỉnh sửa dữ liệu

Danh sách tám sách mẫu nằm trong `seedProducts` ở `script.js`. Khi mở lần đầu, website lưu danh sách này vào localStorage.
