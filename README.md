# Giáng Sinh An Lành — Cây Thông Noel 3D Tương Tác

Website chúc mừng Giáng Sinh chạy trực tuyến trên **GitHub Pages**, kết hợp cây thông Noel 3D vẽ bằng HTML5 Canvas, tuyết rơi đa lớp, cực quang mùa đông, hộp nhạc Web Audio và tính năng gửi thiệp chúc mừng cá nhân hóa.

**Xem trực tuyến:** https://thanhdz1804.github.io/merichismate/

## Tính năng nổi bật

- **Cây thông Noel 3D xoay 360°**: 13 tầng tán thông phủ tuyết nhẹ, dây đèn xoắn ốc phát sáng, quả châu phản quang và ngôi sao Bethlehem tỏa hào quang — kéo chuột/ngón tay để xoay cây, chạm tán cây để bắn bụi sao.
- **3 chủ đề ánh sáng**: *Cổ Điển* (Vàng & Đỏ ấm áp), *Bắc Cực* (Tuyết trắng & Xanh băng), *Rừng Thông* (Lục bảo & Hổ phách).
- **Hộp nhạc Giáng Sinh tích hợp**: Tự tổng hợp âm thanh celesta bằng Web Audio API với giai điệu *We Wish You a Merry Christmas* và *Jingle Bells*.
- **Treo đèn ước nguyện & chia sẻ link thiệp**: Viết tên người nhận và lời chúc để thả đèn ước bay lên cây thông, kèm nút sao chép link thiệp cá nhân hóa (`?to=...&from=...&msg=...`).
- **4 hộp quà bí mật dưới gốc cây & Pháo hoa**: Nhấp vào từng hộp quà để mở lời chúc Giáng Sinh bất ngờ và bắn pháo hoa trên bầu trời đêm.
- **Đếm ngược Giáng Sinh trực tiếp** theo thời gian thực.

## Cấu trúc dự án

```text
.
├── index.html   # Cấu trúc trang, SEO/Open Graph & các hộp thoại tương tác
├── styles.css   # Giao diện đêm đông & 3 bảng màu chủ đề
├── app.js       # Engine cây thông 3D, tuyết rơi, pháo hoa & hộp nhạc Web Audio
├── .nojekyll    # Phục vụ trực tiếp file tĩnh trên GitHub Pages
└── README.md
```
