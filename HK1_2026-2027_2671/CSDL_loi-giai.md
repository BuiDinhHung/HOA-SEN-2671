# Cơ sở dữ liệu: lời giải 2 đề thử

Chỉ mở sau khi đã tự làm. Đây là lời giải tự soạn, không phải của giảng viên. Một câu SELECT có thể có nhiều cách viết đúng.

# ĐỀ 1

**Câu 1.** a) Phần A, ý 2. b) Ý 5. c) Ý 10. d) Ý 12.

**Câu 2. ERD thư viện**

| Mối kết hợp | Bản số | Thuộc tính riêng |
|---|---|---|
| THELOAI – *gồm* – SACH | 1–N | |
| SACH – *được viết bởi* – TACGIA | M–N | |
| DOCGIA – *lập* – PHIEUMUON | 1–N | |
| PHIEUMUON – *chứa* – SACH | M–N | NgayTra |

```
THELOAI ──1──<gồm>──N── SACH ──M──<viết>──N── TACGIA
                          │N
                       <chứa>── NgayTra
                          │M
DOCGIA ──1──<lập>──N── PHIEUMUON
```

Lược đồ quan hệ (in đậm = khóa chính, # = khóa ngoại):
- THELOAI(**MaTL**, TenTL)
- SACH(**MaSach**, TenSach, NamXB, MaTL#)
- TACGIA(**MaTG**, TenTG)
- SACH_TACGIA(**MaSach#, MaTG#**)
- DOCGIA(**MaDG**, HoTen, NgaySinh, DiaChi)
- PHIEUMUON(**MaPM**, NgayMuon, MaDG#)
- CT_PHIEUMUON(**MaPM#, MaSach#**, NgayTra)

**Câu 3**

```sql
-- D1.1
SELECT MaSV, HoTen
FROM SINHVIEN
WHERE MaKhoa = 'CNTT' AND NamSinh >= 2004
ORDER BY HoTen;

-- D1.2
SELECT s.HoTen, m.TenMH, k.Diem
FROM KETQUA k
JOIN SINHVIEN s ON s.MaSV = k.MaSV
JOIN MONHOC m ON m.MaMH = k.MaMH
WHERE k.Diem >= 8;

-- D1.3
SELECT kh.TenKhoa, COUNT(s.MaSV) AS SoSV
FROM KHOA kh
LEFT JOIN SINHVIEN s ON s.MaKhoa = kh.MaKhoa
GROUP BY kh.MaKhoa, kh.TenKhoa;

-- D1.4
SELECT s.MaSV, s.HoTen, AVG(k.Diem) AS DiemTB
FROM SINHVIEN s
JOIN KETQUA k ON k.MaSV = s.MaSV
GROUP BY s.MaSV, s.HoTen
HAVING AVG(k.Diem) >= 7;

-- D1.5
SELECT s.MaSV, s.HoTen
FROM SINHVIEN s
WHERE NOT EXISTS (SELECT 1 FROM KETQUA k WHERE k.MaSV = s.MaSV);

-- D1.6
SELECT s.MaSV, s.HoTen
FROM SINHVIEN s
JOIN KETQUA k ON k.MaSV = s.MaSV
WHERE k.MaMH = 'CSDL'
  AND k.Diem = (SELECT MAX(Diem) FROM KETQUA WHERE MaMH = 'CSDL');
```

- Câu 3: phải đếm `COUNT(s.MaSV)`. Nếu dùng `COUNT(*)`, khoa chưa có sinh viên sẽ ra 1 thay vì 0.
- Câu 6: phải lọc môn ở **cả hai** chỗ, nếu không sẽ lấy nhầm điểm môn khác.

# ĐỀ 2

**Câu 1.** a) Phần A, ý 3. b) Ý 6. c) Ý 7. d) A⁺ = {A, B, C, D} nên **khóa là A**. Khóa chỉ có một thuộc tính nên đạt 2NF. C phụ thuộc bắc cầu (A → B → C) nên không đạt 3NF. **Dạng chuẩn cao nhất: 2NF** (giả sử R đã ở 1NF).

**Câu 2. ERD công ty**

| Mối kết hợp | Bản số | Thuộc tính riêng |
|---|---|---|
| PHONGBAN – *có* – NHANVIEN | 1–N | |
| NHANVIEN – *làm trưởng* – PHONGBAN | 1–1 | NgayNhanChuc |
| NHANVIEN – *tham gia* – DUAN | M–N | SoGio |
| NHANVIEN – *có* – THANNHAN (yếu) | 1–N | |

```
              <có>
PHONGBAN ──1────────N── NHANVIEN ──M──<tham gia>──N── DUAN
    └──1──<làm trưởng>──1──┘ │1             └── SoGio
               │             <có>
         NgayNhanChuc        │N
                        [[THANNHAN]]
```
DienThoai là thuộc tính đa trị (bầu dục đôi) của NHANVIEN.

Lược đồ quan hệ:
- PHONGBAN(**MaPB**, TenPB, MaTruongPhong#, NgayNhanChuc)
- NHANVIEN(**MaNV**, HoTen, NgaySinh, Luong, MaPB#)
- DIENTHOAI_NV(**MaNV#, SoDT**)
- DUAN(**MaDA**, TenDA)
- THAMGIA(**MaNV#, MaDA#**, SoGio)
- THANNHAN(**MaNV#, TenTN**, NgaySinh, QuanHe)

Khóa ngoại trưởng phòng đặt ở PHONGBAN vì phòng nào cũng có trưởng, còn đa số nhân viên thì không làm trưởng.

**Câu 3**

```sql
-- D2.1
SELECT MaSP, TenSP, DonGia
FROM SANPHAM
WHERE DonGia BETWEEN 100000 AND 500000
ORDER BY DonGia DESC;

-- D2.2
SELECT h.MaHD, h.NgayLap, k.TenKH
FROM HOADON h
JOIN KHACHHANG k ON k.MaKH = h.MaKH
WHERE h.NgayLap >= '2026-12-01' AND h.NgayLap < '2027-01-01';

-- D2.3
SELECT MaHD, SUM(SoLuong * DonGiaBan) AS TongTien
FROM CTHD
GROUP BY MaHD;

-- D2.4
SELECT k.MaKH, k.TenKH
FROM KHACHHANG k
JOIN HOADON h ON h.MaKH = k.MaKH
GROUP BY k.MaKH, k.TenKH
HAVING COUNT(*) >= 2;

-- D2.5
SELECT s.MaSP, s.TenSP
FROM SANPHAM s
WHERE NOT EXISTS (SELECT 1 FROM CTHD c WHERE c.MaSP = s.MaSP);

-- D2.6
SELECT k.MaKH, k.TenKH, SUM(c.SoLuong * c.DonGiaBan) AS TongTien
FROM KHACHHANG k
JOIN HOADON h ON h.MaKH = k.MaKH
JOIN CTHD c ON c.MaHD = h.MaHD
GROUP BY k.MaKH, k.TenKH
HAVING SUM(c.SoLuong * c.DonGiaBan) = (
    SELECT MAX(t.Tong)
    FROM (SELECT SUM(c2.SoLuong * c2.DonGiaBan) AS Tong
          FROM HOADON h2
          JOIN CTHD c2 ON c2.MaHD = h2.MaHD
          GROUP BY h2.MaKH) t
);

-- D2.7
SELECT k.MaKH, k.TenKH
FROM KHACHHANG k
WHERE NOT EXISTS (
    SELECT 1 FROM SANPHAM s
    WHERE NOT EXISTS (
        SELECT 1
        FROM HOADON h
        JOIN CTHD c ON c.MaHD = h.MaHD
        WHERE h.MaKH = k.MaKH AND c.MaSP = s.MaSP
    )
);
```

- D2.2: `MONTH(NgayLap) = 12 AND YEAR(NgayLap) = 2026` cũng đúng.
- D2.6: cách ngắn hơn trong SQL Server là `SELECT TOP 1 WITH TIES … ORDER BY SUM(…) DESC`.
- D2.7 (câu thưởng) đọc là: *không có sản phẩm nào mà khách này chưa mua*.
