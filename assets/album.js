/* =====================================================================
   ALBUM ẢNH DÙNG CHUNG CHO TOÀN BỘ WEBSITE
   – Trang chủ: album lớn bên phải tiêu đề.
   – Các trang khác: ảnh nền ở đầu trang, tự chuyển theo cùng danh sách này.

   SỬA CHÚ THÍCH: đổi nội dung trong dấu nháy sau  chu:  của ảnh tương ứng.
   THÊM ẢNH     : chép ảnh vào thư mục img/album/ rồi thêm một dòng { ... },
   BỎ ẢNH       : xóa cả dòng { ... } của ảnh đó.
   ĐỔI THỨ TỰ   : đổi vị trí các dòng (thứ tự dòng = thứ tự trình chiếu).

   Các trường của mỗi ảnh:
     anh     : đường dẫn ảnh (bắt buộc)
     chu     : chú thích hiện trên ảnh (bắt buộc)
     vitri   : phần ảnh ưu tiên giữ lại khi cắt khung, 'ngang% dọc%'
               ví dụ '50% 50%' giữa ảnh, '30% 50%' lệch trái, '50% 20%' lệch lên trên
     lienket : trang mở khi bấm chú thích, ví dụ 'cong-trinh.html?id=61' (có thể bỏ)
     dautrang: false nếu KHÔNG muốn dùng ảnh này làm ảnh đầu các trang con (có thể bỏ)

   Lưu ý: giữ nguyên dấu nháy ' ' quanh chữ và dấu phẩy cuối mỗi dòng.
   Nếu trong chú thích có dấu nháy đơn, viết là \'  (ví dụ: Kh\'leang).
   ===================================================================== */
window.ALBUM = [
  { anh: 'img/album/01-goc-mai-go.jpg', chu: 'Đầu đao, tàu mái và hệ kẻ, bẩy chạm khắc của tháp chuông chùa Keo - Thái Bình', vitri: '42% 50%' },
  { anh: 'img/album/02-dinh-doc-lap-mat-dung.jpg', chu: 'Rèm hoa đá chắn nắng và phù điêu trên mặt đứng – Dinh Độc Lập, TP.HCM', vitri: '62% 50%', lienket: 'cong-trinh.html?id=61' },
  { anh: 'img/album/03-mai-ngoi-dao-cong.jpg', chu: 'Mái ngói đao cong và hiên cột gỗ của công trình tín ngưỡng truyền thống chùa Keo - Thái Bình', vitri: '50% 30%' },
  { anh: 'img/album/04-cao-dang-da-lat.jpg', chu: 'Khối nhà cong ốp gạch với hành lang cột tròn Trường Cao đẳng Đà Lạt (Lycée Yersin) - Lâm Đồng', vitri: '50% 45%', lienket: 'cong-trinh.html?id=19' },
  { anh: 'img/album/05-thanh-nha-ho.jpg', chu: 'Cổng thành đá – Thành nhà Hồ, Thanh Hóa', vitri: '45% 60%' },
  { anh: 'img/album/06-thap-cham.jpg', chu: 'Tường tháp Chăm Mỹ Sơn xây gạch với trụ ốp và tượng trong khám - Đà Năng', vitri: '50% 45%' },
  { anh: 'img/album/07-noi-that-nha-go.jpg', chu: 'Không gian nội thất nhà gỗ truyền thống Hội An: hệ rui, mè, ngói âm dương và cột câu đối khảm - Đà Nẵng', vitri: '50% 50%' },
  { anh: 'img/album/08-nha-mai-doc.jpg', chu: 'Nhà nguyện toà Giám mục Buôn Mê Thuột mái dốc lớn, khung gỗ và tường đá thích ứng khí hậu cao nguyên', vitri: '35% 50%' },
  { anh: 'img/album/09-anh-tu-lieu.jpg', chu: 'Trụ sở Uỷ ban Hành chính tỉnh Nghĩa Lộ (cũ) với khau cút dân tộc Thái', vitri: '50% 50%' },
];

/* Thời gian chuyển ảnh (mili-giây) */
window.ALBUM_TOC_DO = 6000;
