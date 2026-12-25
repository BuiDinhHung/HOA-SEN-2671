# Lý thuyết hệ điều hành: lý thuyết để đọc

Bám theo 7 chương trong file ôn tập của thầy (3, 5, 9, 10, 11, 13, 14). Đọc xong chương nào thì làm trắc nghiệm chương đó.

## Chương 3. Tiến trình

**Tiến trình** là chương trình đang chạy. Chương trình nằm trên đĩa là thụ động; tiến trình là chủ động, có PC, thanh ghi, ngăn xếp, heap, dữ liệu.

### Năm trạng thái

| Trạng thái | Nghĩa |
|---|---|
| New | Đang được tạo |
| Ready | Đủ điều kiện chạy, **chờ CPU** |
| Running | Đang dùng CPU |
| Waiting | **Chờ sự kiện**, ví dụ I/O |
| Terminated | Đã kết thúc |

| Chuyển tiếp | Nguyên nhân |
|---|---|
| New → Ready | Được hệ điều hành tiếp nhận |
| Ready → Running | Được chọn cấp CPU |
| Running → Ready | Hết lát thời gian hoặc bị giành CPU |
| Running → Waiting | Yêu cầu I/O, chờ sự kiện |
| Waiting → Ready | I/O xong |
| Running → Terminated | Kết thúc, exit() |

**Không có** Waiting → Running trực tiếp: phải qua Ready.

### PCB và chuyển ngữ cảnh
**PCB** lưu thông tin quản lý một tiến trình: trạng thái, mã số, bộ đếm chương trình (địa chỉ lệnh kế tiếp), thanh ghi, thông tin điều phối, bộ nhớ, I/O.

**Chuyển ngữ cảnh P → Q:** lưu P vào PCB của P, rồi khôi phục Q từ PCB của Q. Đây là chi phí thuần, CPU không làm việc có ích lúc đó.

### Ba bộ điều phối

| Bộ điều phối | Quyết định | Tần suất |
|---|---|---|
| Dài hạn | Nhận công việc nào vào hệ thống | Thấp |
| Ngắn hạn (CPU) | Tiến trình Ready nào được CPU | Rất cao |
| Trung hạn | Swap out / swap in khi thiếu bộ nhớ | Trung bình |

## Chương 5. Điều phối CPU

- **CPU scheduler** chọn tiến trình; **dispatcher** thực hiện việc trao CPU. **Dispatch latency:** thời gian để dừng tiến trình này và chạy tiến trình kia.
- **Không cưỡng đoạt:** tiến trình giữ CPU đến khi xong hoặc tự chờ. **Cưỡng đoạt:** có thể bị lấy CPU giữa chừng.

### Công thức
- Turnaround = hoàn tất − đến
- Waiting = turnaround − burst
- Response = lần đầu có CPU − đến

### Các thuật toán

| Thuật toán | Quy tắc | Ưu | Nhược |
|---|---|---|---|
| FCFS | Đến trước chạy trước | Đơn giản | Convoy effect |
| SJF | Burst ngắn nhất, không cưỡng đoạt | Chờ trung bình thấp | Khó biết trước burst, có thể đói |
| SRTF | Thời gian **còn lại** ngắn nhất, cưỡng đoạt | Chờ trung bình rất thấp | Có thể đói |
| RR | Mỗi lượt một quantum, hết thì về cuối hàng | Đáp ứng tốt | Quantum nhỏ thì chuyển ngữ cảnh nhiều |
| Priority | Ưu tiên cao chạy trước | Linh hoạt | Đói, khắc phục bằng **aging** |

- **Convoy effect:** nhiều tiến trình ngắn phải chờ sau một tiến trình dài.
- RR với quantum rất lớn trở thành **FCFS**.

### Ví dụ: P1(0,8), P2(1,4), P3(2,9), P4(3,5)

| Thuật toán | Biểu đồ Gantt | Chờ trung bình |
|---|---|---|
| FCFS | P1 [0–8] P2 [8–12] P3 [12–21] P4 [21–26] | 8,75 |
| SJF | P1 [0–8] P2 [8–12] P4 [12–17] P3 [17–26] | 7,75 |
| SRTF | P1 [0–1] P2 [1–5] P4 [5–10] P1 [10–17] P3 [17–26] | 6,5 |

**Cách làm SRTF:** mỗi khi có tiến trình mới đến, so burst của nó với phần *còn lại* của tiến trình đang chạy.

## Chương 9. Quản lý bộ nhớ

- **Địa chỉ logic:** do CPU sinh ra. **Địa chỉ vật lý:** vị trí thật trên RAM. **MMU** đổi từ logic sang vật lý.
- **Gắn địa chỉ (binding):** lúc biên dịch, lúc nạp, hoặc lúc **thực thi**. Chỉ cách cuối cho phép di chuyển tiến trình khi đang chạy.

### Cấp phát liên tục

| Chiến lược | Chọn vùng trống |
|---|---|
| First-fit | Đầu tiên đủ lớn |
| Best-fit | Nhỏ nhất đủ lớn, để lại nhiều mảnh vụn |
| Worst-fit | Lớn nhất |

- **Phân mảnh ngoài:** tổng chỗ trống đủ nhưng không liền nhau. Khắc phục bằng **compaction** (dồn lại) hoặc paging.
- **Phân mảnh trong:** cấp thừa, phần dư trong vùng đã cấp bị bỏ phí.

### Phân trang (paging)
- Bộ nhớ logic chia thành **page**, bộ nhớ vật lý chia thành **frame**, cùng kích thước.
- **Page table** cho biết page nằm ở frame nào.
- Hết phân mảnh ngoài, vẫn có phân mảnh trong.

**Ví dụ đổi địa chỉ:** trang 1024 byte, địa chỉ logic 2500, page 2 → frame 5.
1. 2500 / 1024 = 2, dư 452 → page 2, offset 452.
2. Địa chỉ vật lý = 5 × 1024 + 452 = **5572**.

**TLB** là bộ nhớ đệm nhanh chứa một phần page table. Ví dụ hit 80%, mỗi lần truy cập bộ nhớ 100 ns, bỏ qua thời gian tra TLB: 0,8 × 100 + 0,2 × 200 = **120 ns**.

### Phân đoạn (segmentation)
Chia theo cấu trúc chương trình: mã, dữ liệu, ngăn xếp. Địa chỉ gồm **(số đoạn, offset)**. Mỗi đoạn có base và limit; offset vượt limit thì báo lỗi. Các đoạn dài khác nhau nên có phân mảnh ngoài.

## Chương 10. Bộ nhớ ảo

**Bộ nhớ ảo** cho phép chạy chương trình khi chưa nạp hết vào RAM. **Demand paging:** chỉ nạp trang khi cần.

### Xử lý page fault
1. MMU thấy trang chưa có trong RAM, báo hệ điều hành.
2. **Kiểm tra truy cập hợp lệ không.** Không hợp lệ thì hủy tiến trình.
3. Tìm frame trống; hết thì chọn trang để thay.
4. Đọc trang từ đĩa vào frame.
5. Cập nhật page table.
6. Chạy lại lệnh gây lỗi.

Page fault là chuyện **bình thường** trong demand paging, không phải luôn là lỗi.

### Thay thế trang

| Thuật toán | Thay trang | Ghi nhớ |
|---|---|---|
| FIFO | Vào RAM sớm nhất | Có thể gặp **Belady**: thêm frame mà lỗi lại tăng |
| Optimal | Sẽ lâu được dùng nhất trong tương lai | Tốt nhất, không cài đặt được trong thực tế, dùng để so sánh |
| LRU | Lâu nhất chưa dùng | Tốt, tốn chi phí theo dõi |
| Clock | Có reference bit = 0; gặp bit 1 thì đặt về 0 và đi tiếp | Xấp xỉ LRU |

**Cách làm bài:** kẻ bảng, mỗi cột một lượt truy cập; có sẵn thì bỏ qua, chưa có thì ghi F; đếm số F. Các lần nạp đầu tiên cũng tính là lỗi.

### Cấp frame và thrashing
- **Fixed allocation:** số frame cố định. **Local replacement:** chỉ thay trang của mình. **Global replacement:** có thể lấy frame của tiến trình khác, dùng RAM hiệu quả hơn nhưng ảnh hưởng lẫn nhau.
- **Thrashing:** phần lớn thời gian dành cho phân trang. Dấu hiệu: CPU thấp, I/O phân trang cao. Khắc phục: **giảm số tiến trình** hoặc thêm RAM.

## Chương 11. Lưu trữ thứ cấp

- **HDD:** platter, track, sector, cylinder. Thời gian truy cập = seek + trễ quay + truyền; seek thường lớn nhất.
- **SSD:** flash, không có bộ phận cơ khí, nhanh hơn, có giới hạn số lần ghi.

### Lập lịch đĩa
Ví dụ: đầu đọc ở 53, hàng đợi 98, 183, 37, 122, 14, 124, 65, 67, đĩa từ 0 đến 199.

| Thuật toán | Cách đi | Tổng quãng đường |
|---|---|---|
| FCFS | Theo thứ tự đến | 640 |
| SSTF | Gần nhất trước, có thể gây đói | 236 |
| SCAN (về phía 0) | Tới mép rồi quay lại | 236 |
| LOOK (về phía 0) | Chỉ tới yêu cầu cuối rồi quay lại | 208 |
| C-SCAN (hướng lên) | Tới mép, nhảy về 0, chỉ phục vụ một chiều | 382 (tính cả đoạn nhảy về) |

### RAID

| Mức | Cách làm | Chịu lỗi |
|---|---|---|
| 0 | Chia dải | Không |
| 1 | Nhân bản | Có |
| 4 | Chia dải, parity trên một đĩa | 1 đĩa; đĩa parity bị nghẽn |
| 5 | Chia dải, parity phân tán | 1 đĩa |
| 10 | Nhân bản trước, chia dải sau | Tốt hơn 0+1 |

## Chương 13. Giao diện hệ thống tập tin

- **Thuộc tính:** tên, loại, vị trí, kích thước, quyền, thời gian, chủ sở hữu.
- **open()** trả về **file descriptor**, giúp các lần read, write sau khỏi phải tìm lại đường dẫn.
- **seek** dời vị trí đọc; **truncate** cắt về độ dài mới, giữ nguyên mục thư mục.
- **Khóa:** *bắt buộc (mandatory)* do hệ điều hành cưỡng chế; *tư vấn (advisory)* do các tiến trình tự tuân thủ.

### Cách truy cập
- **Tuần tự:** đọc lần lượt.
- **Trực tiếp:** nhảy đến khối bất kỳ. Vị trí = phần đầu + số bản ghi × độ dài bản ghi (bản ghi đánh số từ 0).
- **Theo chỉ mục:** chỉ mục ánh xạ khóa → vị trí.

### Cấu trúc thư mục

| Loại | Đặc điểm |
|---|---|
| Một cấp | Mọi tập tin chung một chỗ, dễ trùng tên |
| Hai cấp | Mỗi người dùng một thư mục |
| Cây | Thư mục lồng nhau, đường dẫn tuyệt đối và tương đối |
| Đồ thị không chu trình | Chia sẻ tập tin bằng liên kết |
| Đồ thị tổng quát | Có thể có chu trình, phải phát hiện khi duyệt |

**Hard link** trỏ đến cùng tập tin; xóa một tên, tập tin vẫn còn qua tên kia. **Symbolic link** chỉ lưu đường dẫn; xóa tập tin gốc thì liên kết bị treo.

### Quyền trong Linux
Thứ tự **chủ sở hữu – nhóm – người khác**; r = 4, w = 2, x = 1.

| Quyền | Trên tập tin | Trên thư mục |
|---|---|---|
| r | Đọc nội dung | Liệt kê tên |
| w | Sửa nội dung | Thêm, xóa mục (cần kèm x) |
| x | Chạy | Đi qua, truy cập khi biết tên |

- `chmod 640` = rw-r-----. `chmod u+x,g-w` cộng, trừ quyền hiện có. `chmod 744` đặt lại toàn bộ.
- **ACL** cấp quyền riêng cho từng người dùng hoặc nhóm.

## Chương 14. Hiện thực hệ thống tập tin

### Các lớp (từ trên xuống)

| Lớp | Việc |
|---|---|
| Logical file system | Thư mục, FCB, quyền |
| File-organization module | Khối logic → khối trên thiết bị |
| Basic file system | Ra lệnh đọc, ghi khối, quản lý bộ đệm |
| I/O control | Trình điều khiển thiết bị, ngắt |

### Cấu trúc dữ liệu
- **FCB (inode trong UNIX):** quyền, kích thước, vị trí khối. Tên tập tin nằm ở thư mục.
- **Bảng mở toàn hệ thống:** một mục cho mỗi tập tin đang mở, có số lượt mở.
- **Bảng mở theo tiến trình:** trỏ về bảng trên, có vị trí đọc riêng. close() giảm số lượt mở; về 0 thì xóa mục chung.

### Cài đặt thư mục
- **Danh sách tuyến tính:** đơn giản, tìm chậm.
- **Bảng băm:** nhanh, phải xử lý **va chạm** nên vẫn cần so tên.

### Cấp phát khối

| Cách | Ưu | Nhược |
|---|---|---|
| Liên tục | Nhanh, truy cập trực tiếp dễ | Phân mảnh ngoài, khó mở rộng |
| Liên kết | Không phân mảnh ngoài, dễ mở rộng | Truy cập trực tiếp kém, tốn con trỏ |
| Chỉ mục | Truy cập trực tiếp tốt | Tốn khối chỉ mục |

**Extent:** nhiều dãy khối liên tục, giúp mở rộng dễ hơn cấp phát liên tục.

**Ví dụ 1, liên tục:** bắt đầu từ khối 120, khối 1024 byte, byte 3600: 3600 = 3 × 1024 + 528 → **khối 123, độ dời 528**.

**Ví dụ 2, inode:** 12 con trỏ trực tiếp + 1 gián tiếp đơn, khối 4 KiB, địa chỉ 4 byte.
Khối gián tiếp chứa 4096 / 4 = 1024 địa chỉ. Tối đa (12 + 1024) × 4 = **4144 KiB**.

## Tự hỏi

1. I/O của P xong thì P sang trạng thái nào?
2. SJF khác SRTF ở điểm nào?
3. Paging loại bỏ loại phân mảnh nào?
4. CPU thấp mà phân trang cao là hiện tượng gì?
5. Quyền x trên thư mục cho phép làm gì?
6. Vì sao cấp phát liên kết kém khi truy cập trực tiếp?

**Đáp án:** 1) Ready. 2) SRTF cưỡng đoạt và so thời gian còn lại. 3) Phân mảnh ngoài. 4) Thrashing. 5) Đi qua và truy cập mục khi biết tên. 6) Phải lần theo con trỏ từ đầu.
