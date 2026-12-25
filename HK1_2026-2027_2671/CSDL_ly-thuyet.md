# Cơ sở dữ liệu: lý thuyết để đọc

Theo thứ tự các bài trong đề cương. Đọc mỗi lần 2–3 mục, rồi gấp lại và trả lời phần "Tự hỏi" ở cuối.

## 1. Khái niệm cơ bản (bài 1)

- **Dữ liệu:** sự kiện được ghi lại, ví dụ "An, 2005, CNTT".
- **Cơ sở dữ liệu (CSDL):** tập dữ liệu có liên quan với nhau, được tổ chức để nhiều người và nhiều chương trình cùng dùng.
- **Hệ quản trị CSDL (DBMS):** phần mềm tạo, lưu, truy vấn và bảo vệ CSDL, ví dụ SQL Server.
- **Hệ CSDL** = CSDL + DBMS (cùng ứng dụng và người dùng).

**Vì sao không lưu bằng tập tin rời?** Tập tin rời dễ trùng lặp, dữ liệu không nhất quán, khó truy vấn, khó phân quyền và khó cho nhiều người sửa cùng lúc. DBMS giải quyết các vấn đề này.

**Các nhóm lệnh SQL**

| Nhóm | Việc | Lệnh |
|---|---|---|
| DDL | Định nghĩa cấu trúc | CREATE, ALTER, DROP |
| DML | Thao tác dữ liệu | SELECT, INSERT, UPDATE, DELETE |
| DCL | Phân quyền | GRANT, REVOKE, DENY |

## 2. Bảng và ràng buộc (bài 2)

| Ràng buộc | Ý nghĩa |
|---|---|
| PRIMARY KEY | Duy nhất và không NULL, mỗi bảng chỉ một |
| FOREIGN KEY | Giá trị phải có ở bảng được tham chiếu, hoặc NULL nếu cho phép |
| UNIQUE | Không trùng, một bảng có thể có nhiều |
| NOT NULL | Bắt buộc có giá trị |
| CHECK | Phải thỏa điều kiện, ví dụ Diem từ 0 đến 10 |
| DEFAULT | Giá trị mặc định khi không nhập |

- Khóa chính có thể gồm nhiều cột, ví dụ (MaSV, MaMH) trong bảng KETQUA.
- Tạo bảng cha trước, bảng con sau. Xóa thì ngược lại.
- **NULL** nghĩa là chưa biết hoặc không có, khác với số 0 và chuỗi rỗng. Kiểm tra bằng `IS NULL`.

## 3. Truy vấn SQL (bài 3 và 4)

**Thứ tự viết:** SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY.
**Thứ tự xử lý về mặt logic:** FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.

Nhờ thứ tự xử lý này mà bạn hiểu được hai điều:
- WHERE chạy trước khi gom nhóm nên **không dùng được** COUNT, SUM, AVG trực tiếp.
- Bí danh đặt ở SELECT dùng được trong ORDER BY nhưng không dùng được trong WHERE.

**Hàm tổng hợp:** `COUNT(*)` đếm mọi dòng; `COUNT(cột)` bỏ qua NULL; SUM, AVG, MIN, MAX cũng bỏ qua NULL.

**Truy vấn con**
- `IN`: giá trị nằm trong danh sách.
- `EXISTS`: có ít nhất một dòng.
- `NOT EXISTS`: không có dòng nào; an toàn hơn `NOT IN` khi dữ liệu có NULL.

## 4. Mô hình dữ liệu và kiến trúc 3 lớp (bài 5)

- **Mô hình mức cao (khái niệm):** gần với người dùng, ví dụ ERD.
- **Mô hình mức cài đặt:** ví dụ mô hình quan hệ.
- **Mô hình mức vật lý:** mô tả cách lưu trên đĩa.
- **Lược đồ (schema):** cấu trúc, ít thay đổi. **Thể hiện (instance):** dữ liệu tại một thời điểm.

| Mức | Mô tả | Ví dụ |
|---|---|---|
| Ngoài | Phần dữ liệu từng nhóm người dùng nhìn thấy | Khung nhìn chỉ có họ tên và điểm |
| Khái niệm | Toàn bộ bảng, quan hệ, ràng buộc | SINHVIEN, KHOA, KETQUA |
| Trong | Cách lưu trữ vật lý | Tập tin, chỉ mục |

- **Độc lập vật lý:** đổi mức trong không ảnh hưởng mức khái niệm. Ví dụ: thêm chỉ mục, câu SELECT vẫn giữ nguyên.
- **Độc lập luận lý:** đổi mức khái niệm không ảnh hưởng mức ngoài. Ví dụ: thêm cột, khung nhìn cũ vẫn chạy. Loại này khó đạt hơn.

## 5. Mô hình thực thể kết hợp, ERD (bài 6)

- **Thực thể:** đối tượng cần quản lý, ví dụ Sinh viên.
- **Thuộc tính:** đặc điểm của thực thể.
- **Mối kết hợp:** liên hệ giữa các thực thể, có thể có thuộc tính riêng.

| Loại thuộc tính | Ví dụ |
|---|---|
| Đơn / phức hợp | Năm sinh / Địa chỉ gồm số nhà, đường, quận |
| Đơn trị / đa trị | Ngày sinh / Số điện thoại |
| Lưu trữ / dẫn xuất | Ngày sinh / Tuổi |
| Khóa | Mã sinh viên |

**Bản số:** 1–1, 1–N, M–N.
**Sự tham gia:** *toàn phần* nếu thực thể nào cũng phải tham gia (nét đôi); *riêng phần* nếu có thể không tham gia (nét đơn).
**Thực thể yếu:** không có khóa riêng, dựa vào thực thể chủ, và luôn tham gia toàn phần vào mối kết hợp xác định nó.

## 6. Mô hình quan hệ (bài 7)

| Thuật ngữ | Nghĩa quen thuộc |
|---|---|
| Quan hệ | Bảng |
| Bộ | Dòng |
| Thuộc tính | Cột |
| Miền giá trị | Các giá trị cột được phép nhận |
| Bậc | Số cột |
| Lực lượng | Số dòng |

- Trong một quan hệ: không có hai bộ giống hệt nhau, thứ tự các bộ không quan trọng, mỗi ô chỉ có một giá trị.
- **Siêu khóa ⊇ khóa ứng viên ⊇ khóa chính:** siêu khóa có thể thừa thuộc tính; khóa ứng viên thì không; khóa chính là một khóa ứng viên được chọn.

**Khi thao tác vi phạm ràng buộc**
- Thêm: có thể trùng khóa, khóa NULL, khóa ngoại không tồn tại.
- Xóa: có thể làm dòng ở bảng con mất chỗ tham chiếu. Cách xử lý: từ chối, xóa lan truyền (CASCADE), hoặc gán NULL.

## 7. Chuyển ERD sang quan hệ (bài 8)

1. Thực thể mạnh → một bảng; thuộc tính phức hợp tách thành các cột đơn.
2. Thực thể yếu → một bảng, khóa = khóa chủ + khóa riêng phần.
3. 1–1 → khóa ngoại đặt ở bên tham gia toàn phần.
4. 1–N → khóa bên 1 sang bên N.
5. M–N → bảng mới, khóa gồm khóa hai bên, kèm thuộc tính của mối kết hợp.
6. Đa trị → bảng mới gồm khóa thực thể + giá trị.
7. Dẫn xuất → thường không lưu.

## 8. Đại số quan hệ (bài 9)

| Phép | Ký hiệu | Số ngôi | Ý nghĩa |
|---|---|---|---|
| Chọn | σ | 1 | Lấy dòng thỏa điều kiện |
| Chiếu | π | 1 | Lấy cột, tự bỏ dòng trùng |
| Hợp, giao, hiệu | ∪ ∩ − | 2 | Hai quan hệ phải **khả hợp**: cùng số cột, miền tương ứng |
| Tích Descartes | × | 2 | Ghép mọi dòng với mọi dòng |
| Kết | ⋈ | 2 | Tích rồi chọn theo điều kiện |
| Chia | ÷ | 2 | Tìm đối tượng liên quan đến **tất cả** |

**Ví dụ:** họ tên sinh viên khoa CNTT.
Đại số: π HoTen (σ MaKhoa = 'CNTT' (SINHVIEN))
SQL: `SELECT DISTINCT HoTen FROM SINHVIEN WHERE MaKhoa = 'CNTT';`

## 9. Phụ thuộc hàm và khóa (bài 10 và 12)

**X → Y:** biết X thì xác định được duy nhất Y. Ví dụ MaSV → HoTen.

**Tiên đề Armstrong**
- Phản xạ: Y ⊆ X thì X → Y.
- Tăng trưởng: X → Y thì XZ → YZ.
- Bắc cầu: X → Y và Y → Z thì X → Z.

**Bao đóng X⁺:** tập mọi thuộc tính suy ra được từ X. Nếu X⁺ chứa tất cả thuộc tính thì X là siêu khóa.

**Tìm khóa, ví dụ:** R(A, B, C, D, E) với A → B, B → C, AD → E.
1. A và D không nằm ở vế phải của phụ thuộc nào, nên **mọi khóa đều phải chứa A và D**.
2. Tính (AD)⁺: AD → thêm B (A → B) → thêm C (B → C) → thêm E (AD → E) = {A, B, C, D, E}.
3. Vậy khóa duy nhất là **AD**.

**Phủ tối tiểu, 3 bước:** (1) tách vế phải thành một thuộc tính; (2) bỏ thuộc tính thừa ở vế trái; (3) bỏ phụ thuộc hàm thừa.

## 10. Dạng chuẩn (bài 11 và 12)

Chuẩn hóa để giảm dư thừa và tránh **dị thường** khi thêm, sửa, xóa.

Ví dụ bảng KETQUA_XAU(**MaSV, MaMH**, HoTen, TenMH, Diem):
- *Sửa:* đổi tên một sinh viên phải sửa nhiều dòng.
- *Thêm:* chưa thể thêm môn mới khi chưa có ai học.
- *Xóa:* xóa kết quả cuối cùng của một môn là mất luôn tên môn.

| Dạng | Điều kiện | Lỗi bị loại |
|---|---|---|
| 1NF | Mỗi ô một giá trị | Đa trị, nhóm lặp |
| 2NF | 1NF + thuộc tính không khóa phụ thuộc toàn bộ khóa | Phụ thuộc vào một phần khóa |
| 3NF | 2NF + không phụ thuộc bắc cầu vào khóa | Không khóa → không khóa |
| BCNF | Mọi vế trái của phụ thuộc không tầm thường là siêu khóa | Vế trái không phải siêu khóa |

Bảng trên **chưa đạt 2NF** vì MaSV → HoTen và MaMH → TenMH chỉ dùng một phần khóa. Tách thành:
- SINHVIEN(**MaSV**, HoTen)
- MONHOC(**MaMH**, TenMH)
- KETQUA(**MaSV, MaMH**, Diem)

**Phân rã tốt** phải không mất thông tin: kết các bảng lại thì được đúng bảng ban đầu. Nên giữ được các phụ thuộc hàm. Phân rã về 3NF luôn đạt được cả hai; BCNF luôn không mất thông tin, nhưng có thể mất phụ thuộc hàm.

## Tự hỏi

1. Thêm chỉ mục mà câu truy vấn không phải sửa, đó là độc lập dữ liệu nào?
2. Vì sao không viết được `WHERE COUNT(*) > 2`?
3. Mối kết hợp M–N chuyển thành gì?
4. Khóa chỉ có một thuộc tính thì có thể vi phạm 2NF không?
5. Khóa chính khác UNIQUE ở điểm nào?

**Đáp án:** 1) Độc lập vật lý. 2) WHERE chạy trước khi gom nhóm, phải dùng HAVING. 3) Bảng mới, khóa gồm khóa hai bên. 4) Không, nếu đó là khóa duy nhất, vì khóa không có "một phần". 5) Khóa chính không NULL và mỗi bảng chỉ có một.
