# 2611Bookstore180202.com

Website bán sách/truyện và ebook dạng demo, thiết kế độc lập với FAHASA, phù hợp triển khai trên GitHub Pages.

## Chạy thử

Mở `index.html` bằng trình duyệt hoặc bật GitHub Pages cho thư mục dự án. Website dùng HTML, CSS và JavaScript thuần, không cần cài thư viện.

## Tính năng

- Tám sản phẩm mẫu dùng ảnh bìa do người dùng cung cấp trong thư mục `assets`.
- Bấm vào ảnh bìa hoặc tên sách để mở hộp chi tiết ở giữa màn hình; lớp nền bên ngoài được làm mờ.
- Tìm kiếm, lọc theo danh mục, sắp xếp và lưu yêu thích.
- Giỏ hàng có cập nhật số lượng và đặt đơn hàng mô phỏng.
- Đăng ký, đăng nhập và đổi mật khẩu demo.
- Biểu mẫu góp ý lưu trên trình duyệt.
- Giao diện responsive, hiệu ứng chuyển động nhẹ và hỗ trợ `prefers-reduced-motion`.

## Lưu ý

Website chỉ là bài tập front-end. Sản phẩm, giỏ hàng, tài khoản demo, góp ý và đơn hàng được lưu trong `localStorage` của trình duyệt hiện tại. Dữ liệu có thể bị xóa hoặc sửa, không đồng bộ giữa thiết bị và không an toàn để lưu mật khẩu thật. Đơn hàng không được gửi tới cửa hàng; không có thanh toán hay backend.

Thông tin email và số điện thoại trong trang liên hệ sẽ hiển thị công khai khi xuất bản. Hãy thay bằng thông tin phù hợp trước khi đưa lên GitHub Pages nếu không muốn công khai thông tin cá nhân.

Các ảnh bìa được cung cấp trong cuộc trò chuyện. Trước khi xuất bản công khai, hãy đảm bảo bạn có quyền sử dụng và phân phối các ảnh này.

## Chỉnh sửa dữ liệu

Danh sách tám sách mẫu nằm trong `data/book-catalog.js`. Khi mở lần đầu, website lưu danh sách này vào localStorage.

## Trang chi tiết sách dùng chung

Tất cả cuốn sách dùng cùng một trang tại `templates/book-detail.html`. Trang nhận mã sách qua tham số URL, ví dụ: `templates/book-detail.html?id=mat-biec`.

- Giao diện trang chi tiết nằm trong `templates/book-detail.css`.
- Logic render trang chi tiết nằm trong `templates/book-detail.js`.
- Thông tin và ảnh bìa dùng chung nằm trong `data/book-catalog.js` và thư mục `assets`.
- Khi thêm sách mới, cập nhật danh sách trong `book-catalog.js` và thêm ảnh bìa tương ứng vào `assets`; không cần tạo một trang HTML riêng cho từng cuốn.
