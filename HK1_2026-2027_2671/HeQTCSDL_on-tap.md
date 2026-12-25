# Hệ quản trị CSDL: tài liệu ôn (SQL Server / T-SQL)

Thi 9:30 Chủ Nhật 10/01/2027, 60 phút.
Lý thuyết: chỉ mục, thủ tục/hàm/trigger/con trỏ, quản trị người dùng.
Tự luận: **viết function và stored procedure** (học kỹ mục 2, 3 và 7).

Lược đồ dùng xuyên suốt:

- KHOA(**MaKhoa**, TenKhoa)
- SINHVIEN(**MaSV**, HoTen, NamSinh, MaKhoa)
- MONHOC(**MaMH**, TenMH, SoTC)
- KETQUA(**MaSV, MaMH**, Diem)

---

## 1. Chỉ mục (index)

Chỉ mục giống mục lục sách: giúp tìm dòng mà không phải đọc cả bảng. SQL Server lưu chỉ mục dạng cây B+.

| | Clustered | Nonclustered |
|---|---|---|
| Dữ liệu | Các dòng của bảng được lưu theo thứ tự khóa | Cấu trúc riêng, trỏ về dòng dữ liệu |
| Số lượng mỗi bảng | Tối đa **1** | Nhiều |
| Hợp với | Khóa chính, tìm theo khoảng | Cột hay lọc, hay JOIN |

Mặc định, PRIMARY KEY tạo clustered index (nếu bảng chưa có) và UNIQUE tạo nonclustered index. **FOREIGN KEY không tự tạo chỉ mục.**

```sql
CREATE NONCLUSTERED INDEX IX_SINHVIEN_MaKhoa ON SINHVIEN(MaKhoa);
GO
CREATE INDEX IX_KETQUA_MaMH ON KETQUA(MaMH) INCLUDE (Diem);
GO
DROP INDEX IX_SINHVIEN_MaKhoa ON SINHVIEN;
GO
```

### Nên tạo khi
- Bảng lớn, truy vấn chỉ lấy một phần nhỏ số dòng.
- Cột hay xuất hiện trong WHERE, JOIN, ORDER BY, GROUP BY.
- Cột khóa ngoại hay dùng để JOIN.
- Cột có nhiều giá trị khác nhau (mã số, email, số điện thoại).

### Không nên tạo khi
- Bảng nhỏ, quét cả bảng vẫn nhanh.
- Bảng thêm/sửa/xóa liên tục mà ít tra cứu.
- Cột ít giá trị khác nhau (giới tính, trạng thái).
- Cột hiếm khi dùng để lọc hoặc sắp xếp.
- Đã có chỉ mục khác phục vụ cùng truy vấn.

**Câu trả lời mẫu:** Chỉ mục làm SELECT nhanh hơn, nhưng tốn dung lượng và làm INSERT/UPDATE/DELETE chậm hơn vì phải cập nhật cả chỉ mục. Do đó chỉ tạo khi lợi ích khi đọc lớn hơn chi phí khi ghi.

**Bẫy:** chỉ mục nhiều cột (A, B) giúp tìm theo A hoặc theo A và B, nhưng thường không giúp nhiều khi chỉ tìm theo B. Viết `YEAR(Ngay) = 2026` khó tận dụng chỉ mục hơn `Ngay >= '20260101' AND Ngay < '20270101'`.

---

## 2. Biến, IF…ELSE, CASE, WHILE

**T-SQL không có `IF … THEN`.** Từ `THEN` chỉ dùng trong `CASE`. Có từ 2 lệnh trở lên thì phải bọc bằng `BEGIN … END`.

```sql
DECLARE @Diem DECIMAL(4,2) = 7.5;

IF @Diem >= 8
    PRINT N'Giỏi';
ELSE IF @Diem >= 5
BEGIN
    PRINT N'Đạt';
    PRINT N'Có thể thi cải thiện';
END
ELSE
    PRINT N'Chưa đạt';
GO

SELECT MaSV, MaMH, Diem,
       CASE WHEN Diem >= 8 THEN N'Giỏi'
            WHEN Diem >= 5 THEN N'Đạt'
            ELSE N'Chưa đạt'
       END AS XepLoai
FROM KETQUA;
GO

DECLARE @i INT = 1;
WHILE @i <= 5
BEGIN
    PRINT @i;
    SET @i = @i + 1;
END
GO
```

---

## 3. Function và stored procedure

| | Function | Stored procedure |
|---|---|---|
| Trả về | **Bắt buộc**: một giá trị hoặc một bảng | Không bắt buộc; có thể trả bảng kết quả, OUTPUT, mã RETURN kiểu số nguyên |
| Cách gọi | Trong SELECT, WHERE, FROM | EXEC |
| INSERT/UPDATE/DELETE bảng thật | **Không** | Được |
| TRY…CATCH, transaction | Không | Được |

### 3.1 Hàm trả về một giá trị (scalar)
```sql
CREATE FUNCTION fn_DiemTB (@MaSV CHAR(10))
RETURNS DECIMAL(4,2)
AS
BEGIN
    DECLARE @KetQua DECIMAL(4,2);

    SELECT @KetQua = SUM(k.Diem * m.SoTC) / SUM(m.SoTC)
    FROM KETQUA k
    JOIN MONHOC m ON m.MaMH = k.MaMH
    WHERE k.MaSV = @MaSV AND k.Diem IS NOT NULL;

    RETURN ISNULL(@KetQua, 0);
END
GO

SELECT MaSV, HoTen, dbo.fn_DiemTB(MaSV) AS DiemTB FROM SINHVIEN;
GO
```
Gọi hàm scalar phải có `dbo.` phía trước.

### 3.2 Hàm trả về bảng (inline): không có BEGIN…END
```sql
CREATE FUNCTION fn_SinhVienTheoKhoa (@MaKhoa CHAR(10))
RETURNS TABLE
AS
RETURN
(
    SELECT MaSV, HoTen, NamSinh
    FROM SINHVIEN
    WHERE MaKhoa = @MaKhoa
);
GO

SELECT * FROM dbo.fn_SinhVienTheoKhoa('CNTT');
GO
```

### 3.3 Hàm trả về bảng nhiều lệnh
```sql
CREATE FUNCTION fn_XepLoai (@MaMH CHAR(10))
RETURNS @kq TABLE (MaSV CHAR(10), Diem DECIMAL(4,2), XepLoai NVARCHAR(20))
AS
BEGIN
    INSERT INTO @kq (MaSV, Diem, XepLoai)
    SELECT MaSV, Diem,
           CASE WHEN Diem >= 5 THEN N'Đạt' ELSE N'Chưa đạt' END
    FROM KETQUA
    WHERE MaMH = @MaMH;

    RETURN;
END
GO
```

### 3.4 Thủ tục có kiểm tra dữ liệu (dạng dễ ra nhất)
```sql
CREATE PROCEDURE sp_ThemSinhVien
    @MaSV CHAR(10),
    @HoTen NVARCHAR(100),
    @NamSinh INT,
    @MaKhoa CHAR(10)
AS
BEGIN
    SET NOCOUNT ON;

    IF EXISTS (SELECT 1 FROM SINHVIEN WHERE MaSV = @MaSV)
    BEGIN
        PRINT N'Mã sinh viên đã tồn tại';
        RETURN 1;
    END

    IF NOT EXISTS (SELECT 1 FROM KHOA WHERE MaKhoa = @MaKhoa)
    BEGIN
        PRINT N'Khoa không tồn tại';
        RETURN 2;
    END

    INSERT INTO SINHVIEN (MaSV, HoTen, NamSinh, MaKhoa)
    VALUES (@MaSV, @HoTen, @NamSinh, @MaKhoa);

    RETURN 0;
END
GO

DECLARE @ma INT;
EXEC @ma = sp_ThemSinhVien 'SV01', N'Nguyễn An', 2004, 'CNTT';
PRINT @ma;
GO
```

### 3.5 Thủ tục có tham số OUTPUT
```sql
CREATE PROCEDURE sp_DemSinhVien
    @MaKhoa CHAR(10),
    @SoLuong INT OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    SELECT @SoLuong = COUNT(*) FROM SINHVIEN WHERE MaKhoa = @MaKhoa;
END
GO

DECLARE @n INT;
EXEC sp_DemSinhVien 'CNTT', @n OUTPUT;
PRINT @n;
GO
```
Lỗi hay gặp: quên chữ OUTPUT khi gọi EXEC.

### 3.6 Thủ tục có transaction
```sql
CREATE PROCEDURE sp_XoaSinhVien @MaSV CHAR(10)
AS
BEGIN
    SET NOCOUNT ON;
    BEGIN TRY
        BEGIN TRANSACTION;
        DELETE FROM KETQUA WHERE MaSV = @MaSV;
        DELETE FROM SINHVIEN WHERE MaSV = @MaSV;
        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
        THROW;
    END CATCH
END
GO
```
Xóa bảng con (KETQUA) trước, bảng cha (SINHVIEN) sau.

---

## 4. Trigger

Trigger tự chạy khi có INSERT, UPDATE hoặc DELETE. Không gọi bằng EXEC, không có tham số.

| Thao tác | Bảng `inserted` | Bảng `deleted` |
|---|---|---|
| INSERT | Dòng mới | Rỗng |
| DELETE | Rỗng | Dòng cũ |
| UPDATE | Dòng **sau** khi sửa | Dòng **trước** khi sửa |

- **AFTER (hoặc FOR):** chạy sau thao tác.
- **INSTEAD OF:** chạy thay cho thao tác.

```sql
CREATE TRIGGER trg_KiemTraDiem ON KETQUA
AFTER INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    IF EXISTS (SELECT 1 FROM inserted WHERE Diem < 0 OR Diem > 10)
    BEGIN
        RAISERROR(N'Điểm phải từ 0 đến 10', 16, 1);
        ROLLBACK TRANSACTION;
    END
END
GO
```
**Bẫy:** trigger chạy một lần cho mỗi **câu lệnh**, không phải mỗi dòng, nên `inserted` có thể chứa nhiều dòng. Kiểm tra bằng EXISTS hoặc JOIN thay vì gán vào một biến.

---

## 5. Con trỏ (cursor)

Dùng để duyệt từng dòng. Chậm hơn cách xử lý cả tập, nên chỉ dùng khi thật sự cần.

**Thứ tự phải thuộc: DECLARE → OPEN → FETCH → WHILE → CLOSE → DEALLOCATE**

```sql
DECLARE @MaSV CHAR(10), @HoTen NVARCHAR(100);

DECLARE cur_SV CURSOR FOR
    SELECT MaSV, HoTen FROM SINHVIEN;

OPEN cur_SV;
FETCH NEXT FROM cur_SV INTO @MaSV, @HoTen;

WHILE @@FETCH_STATUS = 0
BEGIN
    PRINT @MaSV + N' - ' + @HoTen;
    FETCH NEXT FROM cur_SV INTO @MaSV, @HoTen;
END

CLOSE cur_SV;
DEALLOCATE cur_SV;
GO
```
- `@@FETCH_STATUS`: 0 là lấy được dòng, -1 là hết dòng hoặc lỗi, -2 là dòng không còn.
- Quên FETCH trong vòng lặp sẽ lặp vô hạn.
- CLOSE đóng con trỏ (có thể OPEN lại); DEALLOCATE giải phóng hẳn.

---

## 6. Login, user, role

| Khái niệm | Phạm vi | Để làm gì |
|---|---|---|
| **Login** | Cả server | Đăng nhập vào SQL Server (xác thực) |
| **User** | Một database | Được vào database đó, thường gắn với một login |
| **Role** | Server hoặc database | Nhóm quyền, cấp cho nhiều người một lần |

Nhớ: *login vào tòa nhà, user vào từng phòng, role là loại thẻ.*

```sql
CREATE LOGIN lan_login WITH PASSWORD = 'MatKhau@Manh123';
GO
USE QLSV;
GO
CREATE USER lan_user FOR LOGIN lan_login;
GO
CREATE ROLE role_GiaoVu;
GO
GRANT SELECT, INSERT, UPDATE ON SINHVIEN TO role_GiaoVu;
GRANT EXECUTE ON sp_ThemSinhVien TO role_GiaoVu;
GO
ALTER ROLE role_GiaoVu ADD MEMBER lan_user;
GO
DENY DELETE ON SINHVIEN TO lan_user;
REVOKE UPDATE ON SINHVIEN FROM role_GiaoVu;
GO
```

- **GRANT:** cấp quyền. **DENY:** cấm. **REVOKE:** gỡ GRANT hoặc DENY đã đặt.
- Thông thường **DENY thắng GRANT**, kể cả GRANT nhận từ role.
- REVOKE khác DENY: sau REVOKE, người dùng vẫn có thể có quyền đó qua role khác.
- Role server có sẵn: `sysadmin`, `securityadmin`, `dbcreator`.
- Role database có sẵn: `db_owner`, `db_datareader` (đọc mọi bảng), `db_datawriter` (thêm/sửa/xóa mọi bảng), `db_securityadmin`.

---

## 7. Đề tự luyện: viết tay, 60 phút

1. Viết hàm nhận mã môn học, trả về số sinh viên đạt môn đó (điểm từ 5).
2. Viết hàm trả về bảng gồm mã, họ tên, điểm của các sinh viên học một môn cho trước.
3. Viết thủ tục cập nhật điểm: kiểm tra sinh viên và môn có tồn tại, điểm từ 0 đến 10; chưa có kết quả thì thêm, có rồi thì sửa.
4. Viết thủ tục nhận mã khoa, trả về bằng OUTPUT số sinh viên và điểm trung bình của khoa.
5. Viết trigger không cho xóa khoa khi còn sinh viên. *(Gợi ý: nếu đã có khóa ngoại, AFTER sẽ không kịp chạy, hãy dùng INSTEAD OF.)*

### Cách làm một câu trong 6 bước
1. Gạch chân **đầu vào** → tham số.
2. Gạch chân **đầu ra** → RETURNS (hàm) hoặc OUTPUT/SELECT (thủ tục).
3. Có thêm/sửa/xóa dữ liệu? Có thì phải là **thủ tục**.
4. Viết khung CREATE … AS BEGIN … END.
5. Kiểm tra dữ liệu sai trước, viết lệnh chính sau.
6. Viết một dòng gọi thử.
