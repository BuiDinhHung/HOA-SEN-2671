# Lý thuyết hệ điều hành: đáp án tự giải

Thi 13:15 Chủ Nhật 10/01/2027, 90 phút.

Đây là đáp án **tự giải, không phải đáp án của thầy**. File có **145 câu**, trong khi thầy nói 250 câu, nên có thể còn file khác. Hãy tự làm từng chương trước rồi mới mở đáp án.

## Chương 3: Tiến trình (20 câu)

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| B | D | A | C | B | A | C | D | B | C |

| 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|---|---|---|---|---|---|---|---|---|---|
| A | D | C | B | D | A | D | B | A | C |

- **Ready** chờ CPU; **Waiting** chờ sự kiện. I/O xong thì về Ready, không chạy ngay (câu 2, 8, 18).
- Hết lát thời gian: Running → Ready. Chờ I/O: Running → Waiting (câu 5, 9).
- Dài hạn: nhận việc mới. Ngắn hạn: chọn tiến trình cấp CPU. Trung hạn: swap (câu 14–17).
- Câu 13: 10 × 0,2 = 2 ms.
- Câu 20: có ngắt không có nghĩa là đổi sang tiến trình khác.

## Chương 5: Điều phối CPU (20 câu)

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| B | D | A | C | B | D | A | B | C | A |

| 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|---|---|---|---|---|---|---|---|---|---|
| D | B | C | D | A | B | B | C | D | A |

**Công thức:** Turnaround = hoàn tất − đến. Waiting = turnaround − burst. Response = lần đầu có CPU − đến.

- Câu 5: turnaround 11 − 2 = 9; burst 3 + 2 = 5; waiting 4; response 4 − 2 = 2.
- Câu 8: P1 [0,5), P2 [5,7), P3 [7,8). Chờ 0, 4, 5, trung bình 3.
- Câu 11: P1 [0,6), P3 [6,8), P2 [8,12). P2 chờ 8 − 1 = 7.
- Câu 13: tại t = 2, P2 còn 3, P3 cần 2, nên P3 giành CPU từ P2.
- Câu 14: P1 [0,2), P2 [2,4), P3 [4,8), P1 [8,13). P3: 8 − 3 = 5.
- Câu 17: P1 [0,2), P2 [2,4), P1 [4,6), P3 [6,7), P2 [7,8). P2 xong lúc 8.
- Câu 20: P1 [0,1), P2 [1,2), P3 [2,4), P2 [4,7), P1 [7,12). P2 chờ 7 − 1 − 4 = 2.

## Chương 9: Quản lý bộ nhớ (20 câu)

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| B | B | B | B | C | B | C | C | C | B |

| 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|---|---|---|---|---|---|---|---|---|---|
| C | B | C | B | B | B | B | C | B | A |

- CPU sinh địa chỉ logic, **MMU** đổi sang địa chỉ vật lý.
- **Page** ở không gian logic, **frame** ở RAM; cùng kích thước.
- Paging: hết phân mảnh ngoài, còn phân mảnh trong. Segmentation: có phân mảnh ngoài.
- Câu 8: B cũng là hiện tượng có thật của best-fit, nhưng C mô tả đúng đặc trưng riêng nhất.
- **Câu 20 nên hỏi thầy:** hạn chế thường được nêu của segmentation là phân mảnh ngoài, nhưng không có trong lựa chọn; A là phương án còn lại hợp lý, vì B, C, D đều sai.

## Chương 10: Bộ nhớ ảo (20 câu)

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| B | C | B | C | B | C | B | C | B | C |

| 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|---|---|---|---|---|---|---|---|---|---|
| C | A | C | B | B | C | C | D | C | C |

- **Xử lý page fault:** kiểm tra hợp lệ → tìm frame trống (hoặc thay trang) → đọc từ đĩa → cập nhật page table → chạy lại lệnh.
- **Thrashing:** CPU thấp, phân trang nhiều; cách xử lý là giảm số tiến trình.
- **Belady (FIFO):** thêm frame mà page fault lại có thể tăng.

## Chương 11: Lưu trữ thứ cấp (20 câu)

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| C | C | B | A | B | C | B | C | C | A |

| 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|---|---|---|---|---|---|---|---|---|---|
| B | B | C | B | B | C | B | C | B | B |

- Câu 9: B "không tối ưu" cũng đúng về mặt kỹ thuật; C (starvation) là nhược điểm đặc trưng nên chọn C.
- SCAN đi hai chiều như thang máy; C-SCAN chỉ phục vụ một chiều; LOOK không chạy tới mép đĩa.
- RAID 0: chia dải, không an toàn. RAID 1: nhân bản. RAID 4: parity một đĩa. RAID 5: parity phân tán. RAID 10: nhân bản trước, chia dải sau.

## Chương 13: Hệ thống tập tin (25 câu)

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| C | A | D | B | C | A | D | B | D | A |

| 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|---|---|---|---|---|---|---|---|---|---|
| B | C | A | D | B | C | D | B | A | C |

| 21 | 22 | 23 | 24 | 25 |
|---|---|---|---|---|
| B | D | A | C | B |

**chmod:** r = 4, w = 2, x = 1; thứ tự chủ sở hữu, nhóm, người khác.

- Câu 5: 120 + 30 + 20 = 170.
- Câu 9: 64 + 5 × 128 = 704.
- Câu 14: `..` từ `/home/lan/os/lab` lên `/home/lan/os`.
- Câu 15: xóa một hard link, tập tin vẫn còn qua link kia.
- Câu 22: chủ sở hữu thêm x; nhóm vốn không có w nên giữ r. Kết quả `rwxr-----`.
- Câu 24: `chmod 744` ghi đè lệnh trước. Kết quả `rwxr--r--`.
- Câu 25: x trên thư mục cho đi qua khi biết tên; r mới cho liệt kê.

## Chương 14: Hiện thực hệ thống tập tin (20 câu)

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| B | D | A | C | B | D | C | A | B | C |

| 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|---|---|---|---|---|---|---|---|---|---|
| A | D | B | D | B | C | A | D | A | B |

- Câu 4: 9000 / 4096 lấy phần nguyên = 2, khối logic 2 → khối 91.
- Câu 15: 18 mod 8 = 2.
- Câu 19: 3600 = 3 × 1024 + 528, khối 120 + 3 = 123, độ dời 528.
- Câu 20: 12 × 4 + (4096 / 4) × 4 = 48 + 4096 = **4144 KiB**.

## Bài tính ở trang cuối

**Thay trang**, chuỗi 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1, 4 frame:

| Thuật toán | Page fault | Lỗi tại lượt |
|---|---|---|
| LRU | 8 | 1, 2, 3, 4, 6, 8, 14, 18 |
| FIFO | 10 | 1, 2, 3, 4, 6, 8, 11, 14, 15, 18 |
| Clock | 8 | 1, 2, 3, 4, 6, 8, 14, 18 |
| Optimal | 8 | 1, 2, 3, 4, 6, 8, 14, 18 |

**Điều phối CPU**, P1(0,8), P2(1,4), P3(2,9), P4(3,5):

| Thuật toán | Đáp ứng TB | Chờ TB | Turnaround TB |
|---|---|---|---|
| FCFS | 8,75 | 8,75 | 15,25 |
| SJF | 7,75 | 7,75 | 14,25 |
| SRTF | 4,25 | 6,5 | 13 |
| RR (q = 2) | 2 | 12,75 | 19,25 |

Các số này đã được tính lại bằng chương trình và khớp với bảng của thầy. Quy ước RR của thầy: tiến trình **mới đến** vào hàng đợi trước tiến trình vừa hết quantum.

## Cách học
1. Làm một chương không nhìn đáp án (khoảng 20 phút).
2. Chấm, chỉ ghi lại câu **sai** và lý do.
3. Hôm sau làm lại đúng các câu sai.
4. Tự vẽ tay lại bảng LRU, FIFO, SRTF, RR ở trang cuối.
