# Hệ quản trị CSDL: lý thuyết để đọc

Bám nội dung thầy dặn cho phần lý thuyết: chỉ mục, lập trình T-SQL (thủ tục, hàm, trigger, con trỏ) và quản trị người dùng. Code mẫu đầy đủ và đề viết tay nằm ở file ôn tập (`HeQTCSDL_on-tap`).

## 1. Chỉ mục

### Chỉ mục là gì?
Cấu trúc dữ liệu phụ giúp tìm dòng nhanh, giống mục lục của sách. Không có chỉ mục phù hợp, SQL Server phải **quét cả bảng** (table scan). Có chỉ mục, nó có thể **tìm thẳng** đến dòng cần (index seek).

### Cấu trúc cây B+
- **Nút gốc:** điểm bắt đầu tìm.
- **Nút trung gian:** chỉ đường.
- **Nút lá:** với clustered là chính dữ liệu; với nonclustered là khóa chỉ mục kèm con trỏ về dòng.

Cây luôn cân bằng nên số bước tìm rất ít, kể cả khi bảng có hàng triệu dòng.

### Phân loại

| Loại | Đặc điểm |
|---|---|
| Clustered | Dữ liệu được lưu theo thứ tự khóa; tối đa 1 mỗi bảng |
| Nonclustered | Cấu trúc riêng, trỏ về dòng; nhiều mỗi bảng |
| Unique | Không cho trùng giá trị |
| Nhiều cột (composite) | Khóa gồm nhiều cột, **thứ tự cột quan trọng** |
| Có INCLUDE | Chứa thêm cột để khỏi quay lại bảng |
| Có điều kiện (filtered) | Chỉ lập trên các dòng thỏa WHERE |

Bảng không có clustered index gọi là **heap**. Chỉ mục nonclustered trên heap trỏ về bằng mã vị trí dòng (RID); trên bảng có clustered index thì trỏ bằng khóa clustered.

### Lợi và hại

| Lợi | Hại |
|---|---|
| Tìm, lọc, JOIN, sắp xếp nhanh hơn | Tốn dung lượng |
| Hỗ trợ đảm bảo duy nhất | INSERT, UPDATE, DELETE chậm hơn |
| | Bị phân mảnh, cần bảo trì |

### Quyết định tạo hay không
Hỏi 4 câu: (1) Bảng có lớn không? (2) Cột có hay dùng để lọc, JOIN hoặc sắp xếp không? (3) Cột có nhiều giá trị khác nhau không? (4) Bảng đọc nhiều hơn ghi không? **Càng nhiều câu "có" thì càng nên tạo.**

| Tình huống | Nên tạo? | Lý do |
|---|---|---|
| Tra cứu theo email trong bảng 2 triệu khách | Có | Bảng lớn, giá trị gần như duy nhất |
| Cột giới tính | Không | Chỉ vài giá trị, vẫn phải đọc rất nhiều dòng |
| Bảng 30 dòng danh mục tỉnh | Không | Quét cả bảng đã rất nhanh |
| Khóa ngoại MaKH trong HOADON, hay JOIN | Có | Khóa ngoại không tự có chỉ mục |
| Bảng log ghi liên tục, hiếm khi đọc | Không, hoặc rất ít | Mỗi lần ghi phải cập nhật chỉ mục |

### Bảo trì
Thêm, xóa nhiều làm chỉ mục **phân mảnh**. `REORGANIZE` sắp xếp lại nhẹ nhàng; `REBUILD` tạo lại hoàn toàn, tốn tài nguyên hơn.

```sql
ALTER INDEX IX_KETQUA_MaMH ON KETQUA REORGANIZE;
ALTER INDEX IX_KETQUA_MaMH ON KETQUA REBUILD;
```

## 2. Lập trình T-SQL

### Lô lệnh và biến
- `GO` kết thúc một lô lệnh. Nó là dấu hiệu của công cụ (SSMS, sqlcmd), không phải lệnh T-SQL. **Biến chỉ sống trong một lô.**
- `DECLARE` khai báo; gán bằng `SET` (một biến) hoặc `SELECT` (một hay nhiều biến, thường lấy từ bảng).
- Biến người dùng có một `@`. Hàm hệ thống có hai `@@`: `@@ROWCOUNT` (số dòng bị tác động), `@@ERROR`, `@@TRANCOUNT`, `@@FETCH_STATUS`.
- `SELECT @x = cột` mà không có dòng nào thì `@x` **giữ giá trị cũ**; `SET @x = (SELECT …)` thì thành NULL.

### Điều khiển

| Cấu trúc | Ghi nhớ |
|---|---|
| IF … ELSE | Không có THEN; nhiều lệnh thì dùng BEGIN … END |
| CASE WHEN … THEN … END | Là biểu thức trả về giá trị, dùng trong SELECT, UPDATE, ORDER BY |
| WHILE | BREAK để thoát, CONTINUE để sang vòng sau |
| TRY … CATCH | Bắt lỗi; trong CATCH dùng ERROR_MESSAGE(), THROW |

## 3. Thủ tục lưu trữ (stored procedure)

Tập lệnh T-SQL có tên, lưu trong CSDL, gọi bằng `EXEC`.

**Lợi ích**
- Dùng lại, sửa một chỗ.
- Giảm lưu lượng mạng: chỉ gửi lời gọi thay vì cả đoạn lệnh.
- Dùng lại kế hoạch thực thi đã có.
- An toàn: cấp quyền chạy thủ tục mà không cần cấp quyền trên bảng; dùng tham số giúp chống SQL injection.

**Ba cách trả kết quả**

| Cách | Dùng cho |
|---|---|
| SELECT trong thủ tục | Trả bảng kết quả |
| Tham số OUTPUT | Trả một vài giá trị |
| RETURN | Trả số nguyên, thường là mã trạng thái (0 = thành công) |

## 4. Hàm do người dùng định nghĩa (function)

| Loại | RETURNS | Thân hàm |
|---|---|---|
| Scalar | Một kiểu dữ liệu | BEGIN … RETURN giá trị … END |
| Inline table-valued | TABLE | Chỉ một RETURN (SELECT …) |
| Multi-statement table-valued | @bien TABLE (…) | Nhiều lệnh, kết thúc bằng RETURN |

**Hàm không được:** thay đổi dữ liệu của bảng thật, dùng TRY…CATCH, dùng transaction, gọi stored procedure thông thường. Hàm được phép thêm, sửa, xóa trên **biến bảng** của chính nó.

**Chọn cái nào?** Cần dùng kết quả trong SELECT hoặc JOIN → hàm. Cần thay đổi dữ liệu → thủ tục.

## 5. Trigger

Thủ tục đặc biệt **tự chạy** khi có sự kiện, không gọi trực tiếp và không có tham số.

| Loại | Khi nào chạy |
|---|---|
| DML: AFTER (= FOR) | Sau INSERT, UPDATE, DELETE và sau khi ràng buộc đã được kiểm tra |
| DML: INSTEAD OF | Thay cho thao tác; dùng được trên cả bảng và view |
| DDL | Khi CREATE, ALTER, DROP |
| Logon | Khi có người đăng nhập |

- `inserted` chứa dòng mới, `deleted` chứa dòng cũ; UPDATE có cả hai.
- Trigger và câu lệnh gây ra nó nằm **cùng một transaction**, nên ROLLBACK trong trigger hủy luôn câu lệnh đó.
- Trigger chạy **một lần cho mỗi câu lệnh**, kể cả khi câu lệnh tác động nhiều dòng hoặc không dòng nào.

**Nên dùng khi** ràng buộc phức tạp mà CHECK và FOREIGN KEY không làm được, khi ghi nhật ký thay đổi, hoặc khi tự cập nhật dữ liệu liên quan. **Hạn chế:** chạy ngầm nên khó dò lỗi và làm chậm thao tác ghi.

## 6. Con trỏ (cursor)

Duyệt kết quả **từng dòng một**.

| Bước | Lệnh | Việc |
|---|---|---|
| 1 | DECLARE … CURSOR FOR | Khai báo, gắn với câu SELECT |
| 2 | OPEN | Chạy câu SELECT |
| 3 | FETCH NEXT … INTO | Lấy một dòng vào biến |
| 4 | WHILE @@FETCH_STATUS = 0 | Lặp khi còn lấy được dòng |
| 5 | CLOSE | Đóng, có thể mở lại |
| 6 | DEALLOCATE | Giải phóng hẳn |

Mặc định con trỏ chỉ đi tới. Con trỏ `SCROLL` cho phép FETCH FIRST, LAST, PRIOR, ABSOLUTE, RELATIVE.

**Nhược điểm:** chậm, tốn bộ nhớ, có thể giữ khóa lâu. Ưu tiên một câu UPDATE hoặc SELECT xử lý cả tập.

## 7. Quản trị người dùng

### Hai lớp bảo mật
1. **Xác thực (authentication):** bạn là ai? → **login**, cấp server.
2. **Phân quyền (authorization):** bạn được làm gì? → **user, role, quyền**.

### Hai chế độ xác thực
- **Windows Authentication:** dùng tài khoản Windows, an toàn hơn.
- **Mixed Mode:** cho cả tài khoản Windows và login riêng của SQL Server (ví dụ `sa`).

### Login và user
Có login mà không có user trong database thì đăng nhập được server nhưng thường **không vào được database đó**. Một login có thể gắn với nhiều user, mỗi database một user.

User đặc biệt: `dbo` (chủ database, toàn quyền trong đó), `guest` (cho login không có user, mặc định bị tắt ở database người dùng).

### Role có sẵn

| Cấp server | Quyền |
|---|---|
| sysadmin | Làm mọi việc |
| securityadmin | Quản lý login |
| dbcreator | Tạo, sửa, xóa database |

| Cấp database | Quyền |
|---|---|
| db_owner | Toàn quyền trong database |
| db_datareader | Đọc mọi bảng |
| db_datawriter | Thêm, sửa, xóa ở mọi bảng |
| db_ddladmin | Tạo, sửa, xóa đối tượng |
| db_securityadmin | Quản lý role và quyền |

Mọi user đều thuộc role `public`.

### Ba lệnh quyền

| Lệnh | Ý nghĩa |
|---|---|
| GRANT | Cho phép |
| DENY | Cấm, thường thắng mọi GRANT |
| REVOKE | Gỡ GRANT hoặc DENY, trở về "không nói gì" |

`WITH GRANT OPTION` cho phép người được cấp cấp tiếp cho người khác.

**Ví dụ suy luận:** An thuộc role GiaoVu có GRANT SELECT.
- `DENY SELECT … TO An` → An **không** đọc được.
- `REVOKE SELECT … FROM An` → An **vẫn** đọc được nhờ role.

**Nguyên tắc:** cấp quyền tối thiểu, và cấp qua role thay vì từng người.

## Tự hỏi

1. Vì sao mỗi bảng chỉ có một clustered index?
2. Chỉ mục (Ho, Ten) có giúp nhiều cho `WHERE Ten = 'An'` không?
3. Hàm có được INSERT vào bảng SINHVIEN không?
4. UPDATE 100 dòng thì trigger chạy mấy lần?
5. CLOSE khác DEALLOCATE thế nào?
6. Login khác user thế nào?

**Đáp án:** 1) Dữ liệu chỉ lưu được theo một thứ tự. 2) Thường không, vì Ten không phải cột đầu. 3) Không, phải dùng thủ tục. 4) Một lần. 5) CLOSE còn mở lại được, DEALLOCATE thì không. 6) Login ở cấp server để đăng nhập, user ở cấp database để nhận quyền.
