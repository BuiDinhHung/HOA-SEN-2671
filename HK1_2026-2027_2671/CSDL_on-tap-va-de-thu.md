# Cơ sở dữ liệu: ôn tập và 2 đề thử

Thi 9:30 Thứ Bảy 09/01/2027, 60 phút, trên giấy, không tài liệu.

| Phần | Thời gian gợi ý |
|---|---|
| Lý thuyết | 10 phút |
| ERD | 18 phút |
| 6 câu SELECT | 27 phút |
| Kiểm tra lại | 5 phút |

Thời gian trên là gợi ý, vì chưa biết thang điểm. Bí câu nào quá 5 phút thì chuyển câu khác.

---

## Phần A. Lý thuyết: câu hỏi và ý trả lời

**1. CSDL và hệ quản trị CSDL khác nhau thế nào?** CSDL là tập dữ liệu có liên quan, được lưu có tổ chức. Hệ quản trị CSDL là phần mềm tạo và quản lý CSDL, ví dụ SQL Server.

**2. Lược đồ và thể hiện?** Lược đồ (schema) là cấu trúc, ít thay đổi. Thể hiện (instance) là dữ liệu tại một thời điểm, thay đổi thường xuyên.

**3. Kiến trúc 3 lớp?** Mức ngoài: khung nhìn của từng nhóm người dùng. Mức khái niệm: cấu trúc toàn bộ CSDL. Mức trong: cách lưu trữ vật lý. Mục đích là **độc lập dữ liệu**.

**4. Độc lập dữ liệu vật lý và luận lý?** Vật lý: đổi cách lưu mà không ảnh hưởng mức khái niệm. Luận lý: đổi mức khái niệm mà không ảnh hưởng mức ngoài.

**5. Các loại khóa?** Siêu khóa: tập thuộc tính xác định duy nhất một dòng. Khóa (ứng viên): siêu khóa tối thiểu. Khóa chính: khóa được chọn, không NULL. Khóa ngoại: tham chiếu đến khóa của bảng khác (hoặc chính bảng đó).

**6. Toàn vẹn thực thể và toàn vẹn tham chiếu?** Thực thể: khóa chính không được NULL. Tham chiếu: khóa ngoại phải khớp một giá trị có thật ở bảng kia, hoặc NULL nếu được phép.

**7. Thực thể yếu?** Thực thể không có khóa riêng, phải dựa vào thực thể chủ. Ví dụ: Thân nhân của Nhân viên.

**8. Thuộc tính đa trị, phức hợp, dẫn xuất?** Đa trị: nhiều số điện thoại. Phức hợp: địa chỉ gồm số nhà, đường, quận. Dẫn xuất: tuổi, tính từ ngày sinh.

**9. Phụ thuộc hàm X → Y?** Hai dòng giống nhau ở X thì phải giống nhau ở Y. Ba tiên đề Armstrong: phản xạ, tăng trưởng, bắc cầu.

**10. Các dạng chuẩn?**
- **1NF:** mỗi ô chỉ có một giá trị.
- **2NF:** 1NF, và thuộc tính không khóa phụ thuộc **toàn bộ** khóa.
- **3NF:** 2NF, và thuộc tính không khóa không phụ thuộc **bắc cầu** vào khóa.
- **BCNF:** với mọi X → Y không tầm thường, X là siêu khóa.

**11. Vì sao cần chuẩn hóa?** Giảm dư thừa, tránh lỗi khi thêm, sửa, xóa.

**12. WHERE và HAVING?** WHERE lọc **dòng** trước khi gom nhóm. HAVING lọc **nhóm** sau GROUP BY.

**13. INNER JOIN và LEFT JOIN?** INNER chỉ lấy dòng khớp ở cả hai bảng. LEFT lấy mọi dòng bảng trái, không khớp thì điền NULL.

**14. Đại số quan hệ?** σ chọn dòng (WHERE), π chọn cột (SELECT DISTINCT), ⋈ kết nối (JOIN), ∪ hợp, ∩ giao, − hiệu.

---

## Phần B. Cách làm bài ERD

1. Gạch chân **danh từ** → thực thể hoặc thuộc tính.
2. Gạch chân **động từ** → mối kết hợp.
3. Chọn khóa cho từng thực thể.
4. Hỏi hai chiều để tìm bản số: *một A có mấy B? một B có mấy A?*
5. Dữ liệu thuộc về cả hai bên (số giờ, số lượng, ngày) → đặt **trên mối kết hợp**.

**Ký hiệu Chen:** chữ nhật = thực thể; thoi = mối kết hợp; bầu dục = thuộc tính; gạch chân = khóa; chữ nhật đôi = thực thể yếu; bầu dục đôi = đa trị. Nếu thầy cô dạy ký hiệu khác, hãy theo ký hiệu trong bài giảng.

### Chuyển sang bảng

| Trong ERD | Thành bảng |
|---|---|
| Thực thể | Một bảng |
| 1–N | Khóa bên **1** thành khóa ngoại ở bên **N** |
| M–N | **Bảng mới**, khóa thường gồm khóa của hai bên |
| 1–1 | Khóa ngoại đặt ở một bên, ưu tiên bên tham gia bắt buộc |
| Thực thể yếu | Bảng mới, khóa = khóa của chủ + khóa riêng phần |
| Thuộc tính đa trị | Bảng mới |

---

## Phần C. Sáu dạng SELECT cần thuộc

Thứ tự viết: **SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY**

| Đề hỏi | Dùng |
|---|---|
| "có điều kiện…, sắp xếp" | WHERE, ORDER BY |
| Thông tin nằm ở nhiều bảng | JOIN … ON |
| "mỗi…", "từng…", "đếm", "tổng" | GROUP BY + COUNT/SUM/AVG |
| "từ 2 trở lên", "trung bình trên 7" | HAVING |
| "chưa từng", "không có" | NOT EXISTS |
| "cao nhất", "nhiều nhất" | So với MAX trong truy vấn con |

**Lỗi hay mất điểm:** quên điều kiện ON; cột trong SELECT không nằm trong GROUP BY; dùng `= NULL` thay vì `IS NULL`; dùng WHERE với COUNT/AVG.

---

# ĐỀ THỬ 1 (60 phút)

**Câu 1. Lý thuyết**
a) Phân biệt lược đồ và thể hiện của CSDL.
b) Phân biệt siêu khóa, khóa chính và khóa ngoại.
c) Nêu điều kiện của 2NF và 3NF.
d) WHERE khác HAVING ở điểm nào?

**Câu 2. Vẽ ERD** cho thư viện, rồi chuyển sang lược đồ quan hệ:
- Độc giả có mã, họ tên, ngày sinh, địa chỉ.
- Sách có mã, tên sách, năm xuất bản. Mỗi sách thuộc một thể loại; một thể loại có nhiều sách. Thể loại có mã và tên.
- Một sách có thể do nhiều tác giả viết; một tác giả viết nhiều sách. Tác giả có mã và tên.
- Mỗi phiếu mượn có mã, ngày mượn và thuộc về một độc giả. Một độc giả có nhiều phiếu mượn.
- Một phiếu mượn gồm nhiều sách; một sách có thể có trong nhiều phiếu. Cần lưu ngày trả của từng sách trong phiếu.

**Câu 3. Viết SELECT** với lược đồ:

KHOA(**MaKhoa**, TenKhoa), SINHVIEN(**MaSV**, HoTen, NamSinh, MaKhoa), MONHOC(**MaMH**, TenMH, SoTC), KETQUA(**MaSV, MaMH**, Diem)

1. Mã, họ tên sinh viên khoa có mã 'CNTT' sinh từ năm 2004 trở về sau, sắp theo họ tên.
2. Họ tên sinh viên, tên môn và điểm của các kết quả từ 8 trở lên.
3. Tên khoa và số sinh viên của từng khoa, kể cả khoa chưa có sinh viên.
4. Mã, họ tên và điểm trung bình của sinh viên có điểm trung bình từ 7 trở lên.
5. Mã, họ tên sinh viên chưa có kết quả môn nào.
6. Mã, họ tên sinh viên có điểm cao nhất môn có mã 'CSDL'.

---

# ĐỀ THỬ 2 (60 phút)

**Câu 1. Lý thuyết**
a) Trình bày kiến trúc 3 lớp và mục đích của nó.
b) Toàn vẹn thực thể và toàn vẹn tham chiếu là gì?
c) Thực thể yếu là gì? Cho ví dụ.
d) Cho R(A, B, C, D) với A → B, B → C, A → D. Tìm khóa và cho biết dạng chuẩn cao nhất của R.

**Câu 2. Vẽ ERD** cho công ty, rồi chuyển sang lược đồ quan hệ:
- Phòng ban có mã và tên. Mỗi phòng có nhiều nhân viên; mỗi nhân viên thuộc đúng một phòng.
- Mỗi phòng có đúng một nhân viên làm trưởng phòng; một nhân viên làm trưởng nhiều nhất một phòng. Cần lưu ngày nhận chức.
- Nhân viên có mã, họ tên, ngày sinh, lương và có thể có nhiều số điện thoại.
- Dự án có mã, tên. Một nhân viên tham gia nhiều dự án, một dự án có nhiều nhân viên. Cần lưu số giờ tham gia.
- Mỗi nhân viên có thể có nhiều thân nhân, gồm tên, ngày sinh, quan hệ. Tên thân nhân chỉ phân biệt được trong cùng một nhân viên.

**Câu 3. Viết SELECT** với lược đồ:

KHACHHANG(**MaKH**, TenKH, ThanhPho), SANPHAM(**MaSP**, TenSP, DonGia), HOADON(**MaHD**, NgayLap, MaKH), CTHD(**MaHD, MaSP**, SoLuong, DonGiaBan)

1. Sản phẩm có đơn giá từ 100000 đến 500000, sắp giá giảm dần.
2. Mã hóa đơn, ngày lập, tên khách của các hóa đơn trong tháng 12/2026.
3. Mã hóa đơn và tổng tiền của từng hóa đơn.
4. Mã, tên khách có từ 2 hóa đơn trở lên.
5. Mã, tên sản phẩm chưa từng được bán.
6. Mã, tên khách có tổng tiền mua cao nhất.

**Câu thưởng (khó):** tìm khách đã mua **tất cả** sản phẩm.
