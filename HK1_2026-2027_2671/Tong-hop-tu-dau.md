# Tổng hợp từ đầu: 4 môn

Chỉ gồm phần cốt lõi để bắt đầu lại. Mỗi môn đi theo 3 bước: **đọc → tự kiểm → luyện tập**. Cần đọc kỹ hơn thì mở link lý thuyết ở cuối mỗi môn.

**Lối tắt:** [Cơ sở dữ liệu](#csdl) · [Hệ quản trị CSDL](#hqt) · [Hệ điều hành](#hdh) · [Hệ thống máy tính](#htmt)

## 1. Cơ sở dữ liệu {#csdl}

Đề: vài câu lý thuyết, 1 bài ERD, khoảng 6 câu SELECT. **Ưu tiên SELECT, rồi ERD, rồi lý thuyết.**

Lược đồ dùng trong ví dụ: KHOA(**MaKhoa**, TenKhoa) · SINHVIEN(**MaSV**, HoTen, NamSinh, MaKhoa) · KETQUA(**MaSV, MaMH**, Diem)

### SELECT: nhìn đề, chọn mẫu

Thứ tự viết: SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY.

| Đề có chữ | Dùng |
|---|---|
| "khoa CNTT", "từ năm…" | WHERE |
| Cần cột ở nhiều bảng | JOIN … ON |
| "mỗi", "từng", "số lượng" | GROUP BY + COUNT, SUM, AVG |
| "có trên 5…", "trung bình từ 7" | HAVING |
| "kể cả chưa có" | LEFT JOIN |
| "chưa từng", "không có" | NOT EXISTS |
| "cao nhất" | = (SELECT MAX(…)) |

```sql
-- Mỗi khoa bao nhiêu sinh viên, kể cả khoa chưa có ai
SELECT k.TenKhoa, COUNT(s.MaSV) AS SoSV
FROM KHOA k
LEFT JOIN SINHVIEN s ON s.MaKhoa = k.MaKhoa
GROUP BY k.MaKhoa, k.TenKhoa;

-- Sinh viên có điểm trung bình từ 7
SELECT s.MaSV, s.HoTen, AVG(k.Diem) AS DiemTB
FROM SINHVIEN s
JOIN KETQUA k ON k.MaSV = s.MaSV
GROUP BY s.MaSV, s.HoTen
HAVING AVG(k.Diem) >= 7;

-- Sinh viên chưa có kết quả nào
SELECT s.MaSV, s.HoTen
FROM SINHVIEN s
WHERE NOT EXISTS (SELECT 1 FROM KETQUA k WHERE k.MaSV = s.MaSV);
```

### ERD: làm 4 bước

1. Gạch chân **danh từ** → thực thể, kèm khóa.
2. Tìm **động từ** nối hai thực thể → mối kết hợp.
3. Hỏi hai chiều "một cái này có mấy cái kia?" → 1–1, 1–N, M–N.
4. Chuyển sang bảng theo quy tắc:

| Gặp | Làm |
|---|---|
| 1–N | Khóa bên 1 sang bên N |
| M–N | Bảng mới, khóa gồm khóa hai bên, kèm thuộc tính của mối kết hợp |
| Đa trị (nhiều số điện thoại) | Bảng mới |
| Thực thể yếu | Khóa chủ + khóa riêng phần |

### Lý thuyết phải thuộc

- **3 mức:** ngoài, khái niệm, trong. Mục đích: độc lập dữ liệu.
- **Lược đồ** là cấu trúc, **thể hiện** là dữ liệu tại một thời điểm.
- **Siêu khóa** có thể thừa; **khóa ứng viên** tối thiểu; **khóa chính** là khóa ứng viên được chọn, không NULL; **khóa ngoại** để tham chiếu.
- **1NF:** mỗi ô một giá trị. **2NF:** không phụ thuộc một phần khóa. **3NF:** không bắc cầu.

<details markdown="1">
<summary>Tự kiểm Cơ sở dữ liệu: trả lời xong mới bấm</summary>

1. "Khoa có trên 10 sinh viên" dùng WHERE hay HAVING? → **HAVING**, vì điều kiện dựa trên COUNT.
2. Sinh viên – Môn học là M–N thì thành mấy bảng? → **3**, có thêm bảng trung gian.
3. R(A, B, C), A → B, B → C: khóa và dạng chuẩn cao nhất? → Khóa **A**, đạt **2NF**, hỏng 3NF vì bắc cầu.
4. Tìm năm sinh bị bỏ trống viết thế nào? → `NamSinh IS NULL`.

</details>

**Tiếp theo:** [Luyện tập](../luyen-tap.html#csdl) · [Lý thuyết đầy đủ](CSDL_ly-thuyet.md) · [2 đề thử](CSDL_on-tap-va-de-thu.md)

## 2. Hệ quản trị CSDL {#hqt}

Đề: lý thuyết, cộng bài viết **function** và **stored procedure**. Thuộc hai khung dưới đây là có điểm phần viết.

### Khung function

```sql
CREATE FUNCTION fn_SoSVKhoa (@MaKhoa CHAR(10))
RETURNS INT
AS
BEGIN
    DECLARE @kq INT;
    SELECT @kq = COUNT(*) FROM SINHVIEN WHERE MaKhoa = @MaKhoa;
    RETURN @kq;
END
GO
SELECT dbo.fn_SoSVKhoa('CNTT');
```

### Khung stored procedure: kiểm tra trước, làm sau

```sql
CREATE PROCEDURE sp_SuaDiem
    @MaSV CHAR(10), @MaMH CHAR(10), @Diem DECIMAL(4,2)
AS
BEGIN
    IF @Diem < 0 OR @Diem > 10
    BEGIN
        PRINT N'Điểm phải từ 0 đến 10';
        RETURN;
    END

    IF NOT EXISTS (SELECT 1 FROM KETQUA WHERE MaSV = @MaSV AND MaMH = @MaMH)
    BEGIN
        PRINT N'Chưa có kết quả này';
        RETURN;
    END

    UPDATE KETQUA SET Diem = @Diem
    WHERE MaSV = @MaSV AND MaMH = @MaMH;
END
GO
EXEC sp_SuaDiem 'SV01', 'CSDL', 8;
```

### So sánh nhanh

| | Function | Procedure | Trigger |
|---|---|---|---|
| Gọi | Trong SELECT, có `dbo.` | EXEC | Tự chạy |
| Trả về | Bắt buộc | Không bắt buộc | Không |
| Sửa bảng thật | Không | Được | Được |
| Tham số | Có | Có, có OUTPUT | Không |

### Lý thuyết phải thuộc

- **Clustered index:** dữ liệu xếp theo khóa, tối đa 1. **Nonclustered:** cấu trúc riêng, nhiều.
- **Nên tạo index:** bảng lớn, cột hay lọc hoặc JOIN, nhiều giá trị khác nhau. **Không nên:** bảng nhỏ, ghi nhiều, cột ít giá trị.
- **IF không có THEN.** Từ 2 lệnh trở lên thì BEGIN … END.
- **Trigger:** `inserted` là dòng mới, `deleted` là dòng cũ. Chạy một lần cho mỗi câu lệnh.
- **Cursor:** DECLARE → OPEN → FETCH → WHILE @@FETCH_STATUS = 0 → CLOSE → DEALLOCATE.
- **Login** ở cấp server, **user** ở cấp database, **role** là nhóm quyền.
- **GRANT** cho phép, **DENY** cấm và thắng GRANT, **REVOKE** gỡ bỏ.

<details markdown="1">
<summary>Tự kiểm Hệ quản trị CSDL: trả lời xong mới bấm</summary>

1. RETURNS khác RETURN? → RETURNS khai báo **kiểu**, RETURN trả **giá trị**.
2. Cần thêm dữ liệu vào bảng thì viết function hay procedure? → **Procedure**.
3. UPDATE 50 dòng, trigger chạy mấy lần? → **1**.
4. Role có GRANT, bản thân bị DENY, đọc được không? → **Không**.

</details>

**Tiếp theo:** [Luyện tập](../luyen-tap.html#hqt) · [Bài học function](HeQTCSDL_bai-hoc-29-12.md) · [Lý thuyết đầy đủ](HeQTCSDL_ly-thuyet.md) · [Code mẫu](HeQTCSDL_on-tap.md)

## 3. Lý thuyết hệ điều hành {#hdh}

Trắc nghiệm nhiều câu. Đọc một chương rồi làm trắc nghiệm đúng chương đó.

| Chương | Phải nhớ |
|---|---|
| 3. Tiến trình | Ready = chờ CPU, Waiting = chờ I/O. I/O xong về **Ready**. Dài hạn nhận việc, ngắn hạn cấp CPU, trung hạn swap |
| 5. Điều phối CPU | SJF không cưỡng đoạt, **SRTF cưỡng đoạt và so phần còn lại**. RR quantum rất lớn = FCFS. Aging chống đói |
| 9. Bộ nhớ | CPU sinh địa chỉ logic, **MMU** đổi sang vật lý. Paging hết phân mảnh **ngoài**, còn phân mảnh **trong** |
| 10. Bộ nhớ ảo | Page fault là bình thường. FIFO có thể gặp **Belady**. **Thrashing:** CPU thấp, đổi trang nhiều → giảm số tiến trình |
| 11. Lưu trữ | SSTF gần nhất trước. RAID 0 không chịu lỗi, 1 nhân bản, 4 parity một đĩa, 5 parity phân tán |
| 13. Tập tin | r = 4, w = 2, x = 1. Trên thư mục, **x** là đi qua. Hard link còn thì dữ liệu còn |
| 14. Hiện thực | Liên tục: nhanh, phân mảnh ngoài. Liên kết: truy cập trực tiếp kém. Chỉ mục: tốn khối chỉ mục |

### 3 dạng tính

- **Điều phối:** turnaround = xong − đến; chờ = turnaround − burst; đáp ứng = lần đầu có CPU − đến.
- **Đổi địa chỉ:** page = địa chỉ chia kích thước trang, lấy phần nguyên; offset = phần dư; vật lý = frame × kích thước + offset.
- **Thay trang:** kẻ bảng, có sẵn thì bỏ qua, chưa có thì ghi F. Các lần nạp đầu cũng là lỗi.

<details markdown="1">
<summary>Tự kiểm Hệ điều hành: trả lời xong mới bấm</summary>

1. P1(0, 5), P2(1, 2) theo SRTF: thứ tự chạy? → P1 [0–1], P2 [1–3], P1 [3–7]. P1 chờ 7 − 0 − 5 = **2**, P2 chờ **0**.
2. Trang 1024, địa chỉ 2100, page 2 → frame 6? → 2100 = 2 × 1024 + 52, vật lý = 6 × 1024 + 52 = **6196**.
3. Chuỗi 1 2 3 1 4, 3 frame, LRU: mấy lỗi, 4 thay trang nào? → **4 lỗi**, thay trang **2**.
4. chmod 750 là gì? → **rwxr-x---**.

</details>

**Tiếp theo:** [Luyện tập](../luyen-tap.html#hdh) · [Lý thuyết đầy đủ](HeDieuHanh_ly-thuyet.md) · [Đáp án 145 câu](HeDieuHanh_dap-an.md)

## 4. Hệ thống máy tính {#htmt}

Chưa có file ôn tập của giảng viên, nên phần này theo slide.

### Công thức phải thuộc

| Dạng | Công thức |
|---|---|
| Dung lượng đĩa | byte/sector × sector/track × track/mặt × mặt/đĩa × số đĩa |
| Truy cập đĩa | seek + nửa vòng quay + truyền. Một vòng = 60 / RPM giây |
| Chu kỳ pipeline | tầng chậm nhất + trễ thanh ghi |
| Thông lượng | 1000 / chu kỳ (ps) = GIPS |
| Độ trễ | số tầng × chu kỳ |
| Rút gọn | A + A'B = A + B; (AB)' = A' + B'; (A + B)' = A'B' |

### Lý thuyết phải thuộc

- **Mạch logic:** đặt biến → bảng chân trị → tổng các tích → rút gọn → vẽ.
- **SRAM:** nhanh, đắt, làm cache. **DRAM:** rẻ, phải làm tươi, làm bộ nhớ chính. Cả hai mất dữ liệu khi mất điện.
- **Cục bộ:** theo thời gian là dùng lại; theo không gian là dùng ô bên cạnh.
- **Miss:** cold (lần đầu), conflict (trùng chỗ), capacity (quá lớn).
- **6 giai đoạn:** Fetch → Decode → Execute → Memory → Write back → PC update.
- **Mã hóa lệnh:** byte lệnh, byte thanh ghi, hằng số **đảo thứ tự byte**.
- **Pipeline** tăng thông lượng, không giảm độ trễ từng lệnh.

<details markdown="1">
<summary>Tự kiểm Hệ thống máy tính: trả lời xong mới bấm</summary>

1. Đĩa 6000 RPM, trễ quay trung bình? → Một vòng 10 ms, trung bình **5 ms**.
2. Pipeline 3 tầng 60, 80, 40 ps, thanh ghi 20 ps? → Chu kỳ **100 ps**, **10 GIPS**, độ trễ **300 ps**.
3. Hằng số 0x200 dạng 4 byte trong mã lệnh? → **00 02 00 00**.
4. Vì sao cache dùng SRAM? → Cần nhanh, chỉ cần dung lượng nhỏ.

</details>

**Tiếp theo:** [Luyện tập](../luyen-tap.html#htmt) · [Lý thuyết đầy đủ](HeThongMayTinh_ly-thuyet.md)
