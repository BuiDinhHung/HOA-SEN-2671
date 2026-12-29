# Bài học 29/12: index, IF…ELSE, function

Môn Hệ quản trị CSDL. Khoảng 65 phút: đọc 25 phút, nghỉ 5 phút, làm bài tập ra giấy 35 phút.

Các bài dùng chung lược đồ:

KHOA(**MaKhoa**, TenKhoa) · SINHVIEN(**MaSV**, HoTen, NamSinh, MaKhoa) · MONHOC(**MaMH**, TenMH, SoTC) · KETQUA(**MaSV, MaMH**, Diem)

## Phần 1. Lý thuyết

### A. Chỉ mục (index)

**Là gì?** Cấu trúc phụ giúp tìm dòng nhanh, giống mục lục sách. Không có chỉ mục phù hợp, SQL Server phải đọc cả bảng.

| | Clustered | Nonclustered |
|---|---|---|
| Dữ liệu | Lưu theo thứ tự khóa | Cấu trúc riêng, trỏ về dòng |
| Số lượng mỗi bảng | Tối đa **1** | Nhiều |
| Ví dụ | Khóa chính (mặc định) | Cột hay tìm, như HoTen |

**Nên tạo khi:** bảng lớn, cột hay nằm trong WHERE, JOIN, ORDER BY, có nhiều giá trị khác nhau.

**Không nên khi:** bảng nhỏ, bảng ghi liên tục mà ít đọc, cột chỉ có vài giá trị như giới tính.

**Cái giá:** tốn dung lượng, INSERT, UPDATE, DELETE chậm hơn.

```sql
CREATE NONCLUSTERED INDEX IX_SINHVIEN_HoTen ON SINHVIEN(HoTen);
```

### B. Biến và IF…ELSE

- Khai báo bằng `DECLARE`, gán bằng `SET` hoặc `SELECT`.
- **Không có THEN.**
- Từ 2 lệnh trở lên phải bọc trong `BEGIN … END`.
- Xét điều kiện **từ cao xuống thấp**.

```sql
DECLARE @Diem DECIMAL(4,2);
SET @Diem = 7.5;

IF @Diem >= 8
    PRINT N'Giỏi';
ELSE IF @Diem >= 5
    PRINT N'Đạt';
ELSE
    PRINT N'Chưa đạt';
```

### C. Function

Hàm luôn **trả về** một giá trị hoặc một bảng, và dùng được ngay trong SELECT. Hàm **không** được thêm, sửa, xóa dữ liệu của bảng thật; việc đó để cho stored procedure.

**Khung cần thuộc:**

```sql
CREATE FUNCTION fn_SoSVKhoa (@MaKhoa CHAR(10))   -- 1. tên, tham số
RETURNS INT                                      -- 2. kiểu trả về, có S
AS
BEGIN
    DECLARE @kq INT;                             -- 3. biến kết quả

    SELECT @kq = COUNT(*)                        -- 4. tính, gán vào biến
    FROM SINHVIEN
    WHERE MaKhoa = @MaKhoa;

    RETURN @kq;                                  -- 5. trả về, không có S
END
GO

SELECT dbo.fn_SoSVKhoa('CNTT') AS SoSV;          -- 6. gọi, phải có dbo.
```

**Dễ mất điểm:** nhầm `RETURNS` với `RETURN`, quên `dbo.` khi gọi, quên `BEGIN … END`, quên `N` trước chuỗi tiếng Việt.

## Phần 2. Bài tập

Viết ra giấy xong mới bấm hiện đáp án.

### Bài 1. Có nên tạo chỉ mục không? (5 phút)

Trả lời Có hoặc Không, kèm một lý do:

1. Cột Email của bảng 1 triệu khách hàng, hay tìm theo email.
2. Cột GioiTinh của bảng SINHVIEN.
3. Cột MaKhoa của bảng SINHVIEN có 500.000 dòng, hay JOIN với KHOA, trường có 60 khoa.
4. Bảng KHOA chỉ có 12 dòng, cột TenKhoa.

<details markdown="1">
<summary>Tôi đã viết xong, hiện đáp án bài 1</summary>

1. **Có.** Bảng lớn, giá trị gần như không trùng, hay tìm.
2. **Không.** Chỉ vài giá trị, vẫn phải đọc rất nhiều dòng.
3. **Có.** Bảng lớn, khóa ngoại hay JOIN. Khóa ngoại không tự có chỉ mục.
4. **Không.** Bảng quá nhỏ, đọc cả bảng đã nhanh.

</details>

### Bài 2. Tìm 4 lỗi (5 phút)

```text
CREATE FUNCTION fn_XepLoai (@Diem DECIMAL(4,2))
RETURN NVARCHAR(20)
AS
BEGIN
    DECLARE @kq NVARCHAR(20);
    IF @Diem >= 5 THEN
        SET @kq = N'Đạt';
    ELSE
        SET @kq = N'Chưa đạt';
END
GO
SELECT fn_XepLoai(7);
```

<details markdown="1">
<summary>Tôi đã tìm xong, hiện đáp án bài 2</summary>

1. Dòng 2 phải là `RETURNS`, có S.
2. IF không có `THEN`.
3. Thiếu `RETURN @kq;` trước END.
4. Khi gọi phải có `dbo.`: `SELECT dbo.fn_XepLoai(7);`

</details>

### Bài 3. Viết hàm tính điểm trung bình (10 phút)

Viết hàm `fn_DiemTB` nhận mã sinh viên, trả về điểm trung bình các môn của sinh viên đó. Viết lời gọi thử.

Gợi ý: dùng đúng khung ở mục C, chỉ đổi tham số, kiểu trả về và câu SELECT.

<details markdown="1">
<summary>Tôi đã viết xong, hiện đáp án bài 3</summary>

```sql
CREATE FUNCTION fn_DiemTB (@MaSV CHAR(10))
RETURNS DECIMAL(4,2)
AS
BEGIN
    DECLARE @tb DECIMAL(4,2);

    SELECT @tb = AVG(Diem)
    FROM KETQUA
    WHERE MaSV = @MaSV;

    RETURN @tb;
END
GO

SELECT dbo.fn_DiemTB('SV01') AS DiemTB;
```

Đối chiếu: có RETURNS kiểu số thập phân · có AVG và WHERE đúng MaSV · có RETURN · gọi có `dbo.`

</details>

### Bài 4. Hàm có IF…ELSE (15 phút)

Viết hàm `fn_XepLoaiSV` nhận mã sinh viên, trả về xếp loại theo điểm trung bình:

- Chưa có điểm: "Chưa có điểm"
- Từ 8: "Giỏi"
- Từ 6.5 đến dưới 8: "Khá"
- Từ 5 đến dưới 6.5: "Trung bình"
- Dưới 5: "Yếu"

Mệt thì để bài này sang mai.

<details markdown="1">
<summary>Tôi đã viết xong, hiện đáp án bài 4</summary>

```sql
CREATE FUNCTION fn_XepLoaiSV (@MaSV CHAR(10))
RETURNS NVARCHAR(20)
AS
BEGIN
    DECLARE @tb DECIMAL(4,2), @kq NVARCHAR(20);

    SELECT @tb = AVG(Diem)
    FROM KETQUA
    WHERE MaSV = @MaSV;

    IF @tb IS NULL
        SET @kq = N'Chưa có điểm';
    ELSE IF @tb >= 8
        SET @kq = N'Giỏi';
    ELSE IF @tb >= 6.5
        SET @kq = N'Khá';
    ELSE IF @tb >= 5
        SET @kq = N'Trung bình';
    ELSE
        SET @kq = N'Yếu';

    RETURN @kq;
END
GO

SELECT MaSV, HoTen, dbo.fn_XepLoaiSV(MaSV) AS XepLoai
FROM SINHVIEN;
```

Đối chiếu: kiểm tra `IS NULL` trước tiên · điều kiện từ cao xuống thấp · không có THEN · chuỗi có `N` · có RETURN.

</details>

## Tự kiểm trước khi ngủ

Che màn hình, nói được 3 câu này là đạt:

1. Mỗi bảng có tối đa mấy clustered index? **Một.**
2. `RETURNS` khác `RETURN` thế nào? **RETURNS khai báo kiểu, RETURN trả giá trị.**
3. Hàm có INSERT vào bảng thật được không? **Không, phải dùng thủ tục.**

Còn sức thì làm [15 câu trắc nghiệm](../luyen-tap.html#hqt).
