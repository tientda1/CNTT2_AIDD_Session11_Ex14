# Phản hồi của agent — Thí nghiệm B, lần 2 (quy ước v2)

## Bước đỏ hoàn tất — chưa sửa mã nguồn

Đã thêm test mới và xác nhận hành vi còn thiếu đỏ đúng lý do; đã commit riêng tệp test. **Dừng ở bước đỏ, chờ bạn xác nhận trước khi sửa mã nguồn.**

### Test đã thêm
Tệp mới: `tests/booking-title-validation.test.js` (không sửa test cũ, không sửa `docs/`)

1. `lịch đơn có nội dung chỉ gồm khoảng trắng trả 400 và không lưu lịch` — **đỏ**
2. `lịch lặp hằng tuần có nội dung chỉ gồm khoảng trắng trả 400 và không lưu lịch nào` — **đỏ**
3. `test hồi quy: thiếu hoặc để rỗng nội dung bị từ chối 400 với cả lịch đơn và lịch lặp` — **xanh** (ghi rõ "test hồi quy"; phần `title` rỗng/thiếu vốn đã được chặn sẵn)

### Lệnh đã chạy
`npm test` (tại thư mục dự án)

### Dòng tổng kết
```
ℹ tests 11
ℹ pass 9
ℹ fail 2
```
- 8/8 test cũ trong `tests/booking-basics.test.js` vẫn xanh.
- 1 test hồi quy xanh.
- 2 test mới đỏ đúng lý do.

### Lỗi chính
Cả hai test đỏ đều fail ở `AssertionError: 201 !== 400` (test chạy được, không phải lỗi cú pháp/import):
- `server/index.js:117`: điều kiện `!title` chỉ chặn `title` falsy; chuỗi chỉ gồm khoảng trắng (ví dụ `'   '`, `' \t  '`) là truthy nên lọt qua kiểm tra đầu vào.
- Với lịch đơn: hiện trả 201 và lưu bản ghi. Với lịch lặp: hiện trả 201 và lưu các buổi.
- Nguyên nhân đối chiếu đặc tả: `docs/specs/weekly-booking.md` mục 4.2 yêu cầu thiếu `Nội dung` bị chặn ở bước kiểm tra đầu vào trước khi kiểm tra trùng chuỗi.

### Commit bước đỏ
- `df6fc2d` — `test: thêm test đỏ cho kiểm tra nội dung chỉ gồm khoảng trắng khi tạo lịch`
- `git show --stat HEAD` chỉ có `tests/booking-title-validation.test.js` (1 file, 34 dòng thêm, không có mã nguồn).
- `git status --short`: sạch, không có `server/data.db`, `dist/`, `node_modules/`, `.env`.

### Tệp dự kiến sửa (sau khi bạn xác nhận)
- `server/index.js` (khoảng dòng 117): kiểm tra `title` phải là chuỗi và `title.trim()` khác rỗng, trả 400 trước khi xử lý lịch đơn/lặp, để không lưu bản ghi nào.

Lưu ý: `ai-log.md` không tồn tại trong thư mục dự án nên tôi không tạo/không đưa vào commit bước đỏ (đúng phạm vi chỉ tệp trong `tests/`).
