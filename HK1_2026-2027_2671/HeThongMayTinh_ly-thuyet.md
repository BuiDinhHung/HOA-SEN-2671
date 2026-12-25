# Hệ thống máy tính: lý thuyết để đọc

Thi 13:15 Thứ Bảy 09/01/2027, 90 phút.

**Phạm vi:** soạn từ slide bộ nhớ (bài 09), slide kiến trúc bộ xử lý (tuần 14) và bài tập mạch logic. **Chưa có 3 file ôn tập cô gửi qua email**, nên có thể còn thiếu nội dung.

## 1. Cổng logic và mạch tổ hợp

| Cổng | Biểu thức | Ra 1 khi |
|---|---|---|
| NOT | A' | A = 0 |
| AND | A·B | Cả hai bằng 1 |
| OR | A + B | Có ít nhất một số 1 |
| NAND | (A·B)' | Không phải cả hai bằng 1 |
| NOR | (A + B)' | Cả hai bằng 0 |
| XOR | A ⊕ B | Hai giá trị khác nhau |

**Công thức hay dùng**
- A + A' = 1; A·A' = 0
- A + A·B = A
- **A + A'·B = A + B**
- De Morgan: (A·B)' = A' + B'; (A + B)' = A'·B'

**Mạch tổ hợp:** đầu ra chỉ phụ thuộc đầu vào hiện tại. Ví dụ: ALU, bộ so sánh bằng.

**5 bước thiết kế mạch**
1. Đặt biến cho đầu vào và đầu ra.
2. Lập bảng chân trị (n đầu vào có 2ⁿ dòng).
3. Lấy các dòng ra 1, viết tổng các tích.
4. Rút gọn.
5. Vẽ mạch và thử lại vài dòng.

**Ví dụ: báo động dây an toàn** (D = có tài xế, I = đánh lửa, B = cài dây)
A = I·D' + I·D·B' = I·(D' + B') = **I·(D·B)'**, gồm một cổng NAND và một cổng AND.

**HCL** mô tả mạch bằng biểu thức. So sánh hai bit bằng nhau:
`bool eq = (a && b) || (!a && !b);`
So sánh hai từ: `bool Eq = (A == B);`

## 2. Các loại bộ nhớ

| | SRAM | DRAM |
|---|---|---|
| Mỗi bit | 4 hoặc 6 transistor | 1 transistor + tụ điện |
| Tốc độ | Nhanh | Chậm hơn khoảng 10 lần |
| Làm tươi | Không cần | Cần, mỗi 10–100 ms |
| Giá | Đắt hơn khoảng 100 lần | Rẻ |
| Dùng làm | Cache | Bộ nhớ chính |

Cả hai đều **mất dữ liệu khi mất điện**.

**Bộ nhớ không mất dữ liệu**

| Loại | Đặc điểm |
|---|---|
| ROM | Ghi sẵn khi sản xuất |
| PROM | Ghi được một lần |
| EPROM | Xóa cả khối bằng tia UV |
| EEPROM | Xóa bằng điện |
| Flash | EEPROM xóa theo khối, mòn sau khoảng 100.000 lần xóa |

**Đọc một ô DRAM:** gửi số hàng (RAS), cả hàng được chép vào bộ đệm hàng; rồi gửi số cột (CAS) để lấy ô cần đọc.

**DRAM cải tiến:** SDRAM dùng xung đồng hồ; DDR truyền dữ liệu ở cả hai cạnh xung.

## 3. Bus và quá trình đọc, ghi

**Bus** là nhóm đường dây mang địa chỉ, dữ liệu và tín hiệu điều khiển, nhiều thiết bị dùng chung.

CPU ↔ bus hệ thống ↔ cầu I/O ↔ bus bộ nhớ ↔ bộ nhớ chính

- **Đọc** (`movl A, %eax`): CPU đưa địa chỉ A lên bus → bộ nhớ lấy từ x đưa lên bus → CPU chép x vào %eax.
- **Ghi** (`movl %eax, A`): CPU đưa địa chỉ A → CPU đưa dữ liệu y → bộ nhớ lưu y tại A.

**Đọc đĩa**
1. CPU gửi lệnh, số khối và địa chỉ đích cho bộ điều khiển đĩa.
2. Bộ điều khiển đọc sector và chuyển thẳng vào bộ nhớ chính bằng **DMA**, không qua CPU.
3. Xong việc, bộ điều khiển báo CPU bằng **ngắt**.

## 4. Đĩa cứng và SSD

**Cấu tạo:** đĩa từ (platter) có 2 mặt → mỗi mặt có nhiều track → mỗi track có nhiều sector. Các track thẳng hàng tạo thành **cylinder**.

**Dung lượng** = byte/sector × sector/track × track/mặt × mặt/đĩa × số đĩa

Ví dụ: 512 × 300 × 20.000 × 2 × 5 = 30.720.000.000 byte = **30,72 GB**.

**Thời gian truy cập** = seek + trễ quay + truyền
- Trễ quay trung bình = ½ × 60 / RPM (giây)
- Truyền = 60 / RPM / số sector mỗi track (giây)

Ví dụ: 7200 RPM, seek 9 ms, 400 sector/track.
- Một vòng: 60 / 7200 = 8,33 ms, nên trễ quay ≈ 4,17 ms (slide làm tròn thành 4 ms).
- Truyền: 8,33 / 400 ≈ 0,02 ms.
- Tổng theo slide: 9 + 4 + 0,02 = **13,02 ms**. Tính chính xác hơn: khoảng 13,19 ms.

Seek và trễ quay chiếm gần hết thời gian; đọc tiếp các byte sau trong sector gần như miễn phí.

**SSD:** không có bộ phận chuyển động nên nhanh, bền va đập, ít tốn điện. Đọc và ghi theo **trang**, nhưng phải xóa cả **khối** trước khi ghi lại. Vì vậy ghi ngẫu nhiên chậm hơn đọc.

## 5. Tính cục bộ (locality)

CPU nhanh hơn bộ nhớ rất nhiều. Khoảng cách này được thu hẹp nhờ tính cục bộ:
- **Theo thời gian:** thứ vừa dùng dễ được dùng lại. Ví dụ biến `sum` trong vòng lặp.
- **Theo không gian:** thứ nằm gần dễ được dùng tiếp. Ví dụ `a[i]`, `a[i+1]`.

Mảng hai chiều trong C được lưu **theo hàng**. Vì vậy vòng ngoài chạy hàng, vòng trong chạy cột là tốt; làm ngược lại thì kém.

**Mẹo:** chỉ số nằm **bên phải nhất** của mảng phải là vòng lặp **trong cùng**. Với `a[k][i][j]`, thứ tự tốt là k → i → j.

## 6. Phân cấp bộ nhớ và cache

Thanh ghi → cache L1 → cache L2 → bộ nhớ chính → đĩa cục bộ → lưu trữ từ xa

Đi càng xa CPU thì càng **chậm, lớn và rẻ**. Mỗi tầng là cache của tầng ngay dưới nó. Nhờ tính cục bộ, hệ thống có dung lượng lớn với giá gần bằng tầng rẻ, mà tốc độ gần bằng tầng nhanh.

- **Hit:** dữ liệu có trong cache.
- **Miss:** không có, phải lấy cả khối từ tầng dưới.
- **Chính sách đặt:** khối mới nằm ở đâu. **Chính sách thay thế:** khối nào bị đẩy ra.

| Loại miss | Nguyên nhân |
|---|---|
| Cold (bắt buộc) | Cache còn trống, truy cập lần đầu |
| Conflict | Nhiều khối cùng ánh xạ vào một chỗ, dù cache còn chỗ |
| Capacity | Tập dữ liệu đang dùng lớn hơn cache |

Ví dụ conflict: đặt theo `i mod 4`, truy cập 0, 8, 0, 8… thì cả hai đều vào vị trí 0 nên luôn miss.

## 7. Kiến trúc Y86

**Trạng thái lập trình viên thấy được:** 8 thanh ghi, 3 cờ điều kiện, PC, bộ nhớ và mã trạng thái.

| Thanh ghi | %eax | %ecx | %edx | %ebx | %esp | %ebp | %esi | %edi |
|---|---|---|---|---|---|---|---|---|
| Mã | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |

- **Cờ:** ZF (kết quả bằng 0), SF (kết quả âm), OF (tràn số).
- **PC:** địa chỉ lệnh đang thực hiện. **%esp:** con trỏ ngăn xếp.
- **Trạng thái:** AOK (bình thường), HLT (gặp halt), ADR (địa chỉ sai), INS (lệnh sai).
- **Phép toán:** addl, subl, andl, xorl. Lệnh dài từ 1 đến 6 byte.

**Mã hóa lệnh, ví dụ** `rmmovl %esp, 0x12345(%edx)`
1. rmmovl → `40`
2. rA = %esp = 4, rB = %edx = 2 → `42`
3. Hằng số 4 byte: 00 01 23 45, **đảo thứ tự byte** → `45 23 01 00`
4. Kết quả: `40 42 45 23 01 00`

## 8. Sáu giai đoạn thực hiện lệnh (SEQ)

| Giai đoạn | Việc |
|---|---|
| Fetch | Đọc lệnh từ bộ nhớ theo PC |
| Decode | Đọc tối đa 2 toán hạng từ thanh ghi (valA, valB) |
| Execute | ALU tính toán, có thể đặt cờ |
| Memory | Đọc hoặc ghi bộ nhớ |
| Write back | Ghi tối đa 2 kết quả vào thanh ghi |
| PC update | Đặt PC sang lệnh kế tiếp |

**Ví dụ** `subl %edx, %ebx` với %edx = 9, %ebx = 21, lệnh ở địa chỉ 0x00c dài 2 byte:
%ebx = 21 − 9 = **12**; cả ba cờ bằng 0; PC = 0x00c + 2 = **0x00e**.

SEQ làm trọn một lệnh trong một chu kỳ nên chu kỳ phải rất dài. Vì vậy cần pipeline.

## 9. Pipeline

Chia việc thành nhiều tầng, mỗi tầng xử lý một lệnh khác nhau cùng lúc.

- **Chu kỳ** = tầng chậm nhất + trễ thanh ghi
- **Thông lượng (GIPS)** = 1000 / chu kỳ (ps)
- **Độ trễ** = số tầng × chu kỳ

| | Không pipeline | 3 tầng |
|---|---|---|
| Chu kỳ | 300 + 20 = 320 ps | 100 + 20 = 120 ps |
| Thông lượng | 3,12 GIPS | 8,33 GIPS |
| Độ trễ | 320 ps | 360 ps |

Pipeline **tăng thông lượng** (2,67 lần) nhưng **tăng nhẹ độ trễ** của từng lệnh.

**Hai giới hạn**
- Các tầng không đều: tốc độ bị quyết định bởi tầng chậm nhất.
- Chia quá nhiều tầng: thời gian ghi thanh ghi chiếm tỉ lệ ngày càng lớn.

## Tự làm

1. Đĩa 6000 RPM, seek 8 ms, 500 sector/track. Thời gian truy cập trung bình?
2. Pipeline 3 tầng 100, 150, 50 ps, thanh ghi 20 ps. Thông lượng và độ trễ?
3. Mã hóa `rmmovl %ecx, 0x100(%ebx)`.
4. Vì sao DRAM cần làm tươi?

**Đáp án**
1. Một vòng 10 ms: 8 + 5 + 0,02 = **13,02 ms**.
2. Chu kỳ 170 ps: **5,88 GIPS**, độ trễ **510 ps**.
3. `40 13 00 01 00 00`.
4. Bit được lưu bằng điện tích trong tụ, tụ bị rò theo thời gian.
