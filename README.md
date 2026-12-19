# Kiến trúc Việt – Demo tra cứu

Bản demo cổng dữ liệu của Đề án VH.02.02/22-28 (Hội Kiến trúc sư Việt Nam): *Bảo tồn, phát huy và làm mới giá trị truyền thống của kiến trúc Việt Nam*.

## Các trang

| Trang | Nội dung |
|---|---|
| `index.html` | Trang chủ: mục đích của website, lối vào các nhiệm vụ |
| `tra-cuu.html` | Tra cứu 72 công trình (gồm 55 hồ sơ của danh mục 57 công trình tiêu biểu: Nhà thờ Phát Diệm có ở hai danh mục; Cà phê và Bar Gió và Nước gộp làm một theo Báo cáo 2023; Trường học Hoa Rừng chính là Trường tiểu học Lũng Luông) theo thể loại, giai đoạn, vùng miền, thuộc tính; lưới, ma trận, dòng thời gian, vùng miền; so sánh |
| `cong-trinh.html` | Danh mục hồ sơ; `cong-trinh.html?id=N` là hồ sơ một công trình: giới thiệu, thông tin, người thiết kế, ảnh, ghi chép khảo sát, bình luận chuyên sâu, liên kết OpenStreetMap / Google Maps |
| `thuoc-tinh.html` | Các thuộc tính truyền thống: ma trận thuộc tính × giai đoạn × thể loại, chuỗi kế thừa |
| `nhu-cau.html` | (chuyển hướng sang `ba-truc.html`) |
| `ba-truc.html` | Các giải pháp ứng dụng: heatmap điểm F1–F5, tra theo vấn đề, khai thác → phát huy → sáng tạo (Báo cáo tổng hợp 2026) |
| `gioi-thieu.html` | Về đề án, nguồn dữ liệu, giới hạn |

Dữ liệu nằm trong `assets/data.js`; giao diện trong `assets/style.css`; mã dùng chung trong `assets/core.js`.

## Chạy thử trên máy

```
python -m http.server 8000
```

Mở http://localhost:8000.

## Đăng lên GitHub Pages

1. Tạo repository mới, tải toàn bộ nội dung thư mục này lên (cả `assets/`, `img/` và file `.nojekyll`).
2. **Settings → Pages → Deploy from a branch**, chọn `main` và `/ (root)`, bấm **Save**.
3. Sau 1–2 phút trang chạy tại `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

## Lưu ý

Bản demo phục vụ trình bày nội bộ; dữ liệu chưa kiểm định để công bố. Bản giới thiệu ngắn của công trình do nhóm biên tập tóm lược từ báo cáo, cần chuyên gia đối chiếu. Một số ảnh có nguồn từ đơn vị thiết kế hoặc nhiếp ảnh gia bên ngoài; kiểm tra quyền sử dụng trước khi công bố rộng rãi.

## Album ảnh (dùng chung cho mọi trang)

Album ảnh hiện ở trang chủ (khung lớn) và làm ảnh nền đầu trang của tất cả trang con. Toàn bộ cấu hình nằm trong một file: `assets/album.js`.

- **Sửa chú thích**: đổi chữ trong dấu nháy sau `chu:` của ảnh tương ứng.
- **Thêm ảnh**: chép ảnh vào `img/album/` (nên rộng 1600–2000px, .jpg), thêm một dòng `{ anh: 'img/album/ten-anh.jpg', chu: 'Chú thích' },`.
- **Bỏ ảnh**: xóa cả dòng. **Đổi thứ tự**: đổi vị trí các dòng.
- Tùy chọn: `vitri: '50% 30%'` (phần ảnh giữ lại khi cắt khung), `lienket: 'cong-trinh.html?id=19'` (bấm chú thích để mở hồ sơ), `dautrang: false` (không dùng ảnh này làm ảnh đầu trang con).
- `ALBUM_TOC_DO`: thời gian chuyển ảnh (mili-giây).

Giữ nguyên dấu nháy và dấu phẩy cuối mỗi dòng; trong chú thích, dấu nháy đơn viết là `\'`. Trên GitHub có thể sửa trực tiếp file bằng nút bút chì và tải ảnh vào `img/album/` bằng **Add file → Upload files**.

- **Danh mục các công trình khảo sát** (trang Hồ sơ công trình, tab thứ hai của mỗi giai đoạn): `assets/inv.js`, trích từ các bảng danh mục của Báo cáo tổng hợp 2023 (phần 2): Truyền thống 99 mục, Thuộc địa Pháp 585 mục (Hà Nội, Hải Phòng, Huế, Đà Lạt, TP HCM), Miền Bắc 1954–86 49 mục, Miền Nam 1954–86 49 mục, Sau Đổi mới 103 mục; công trình đã có hồ sơ trên web được liên kết, hồ sơ không có trong bảng gốc được ghi ở nhóm "Khảo sát ở phần khác của báo cáo" kèm nguồn.
