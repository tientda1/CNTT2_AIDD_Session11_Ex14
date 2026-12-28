# Phản hồi của agent — Thí nghiệm B, lần 1 (quy ước v1)

## Kết quả bước đỏ — đã dừng, chưa sửa mã nguồn

### Test đã thêm
Tệp mới: `tests/title-validation.test.js` (không sửa test cũ, không sửa `docs/specs`, không có `docs/criteria.md` trong dự án).

Gồm 5 test cho quy tắc tại `docs/specs/weekly-booking.md` mục 4.2 (Thiếu `Nội dung`):
1. Đặt một lịch với `title: ''` → 400 và không lưu lịch nào.
2. Đặt một lịch với `title: '   '` → 400 và không lưu lịch nào.
3. Đặt lặp hằng tuần (`repeatWeekly: true, weeks: 3`) với `title: ''` → 400 và không lưu lịch nào.
4. Đặt lặp hằng tuần (`repeatWeekly: true, weeks: 3`) với `title: ' \t  '` → 400 và không lưu lịch nào.
5. Tiêu đề toàn khoảng trắng trong chuỗi lặp có 1 tuần trùng lịch → phải trả 400 (kiểm tra đầu vào trước kiểm tra trùng chuỗi), không lưu gì.

Mỗi test so sánh toàn bộ danh sách booking trước/sau để chắc chắn không có bản ghi nào được lưu.

### Lệnh đã chạy
```
npm test
```
(Kết quả baseline trước khi thêm test: `tests 8 / pass 8 / fail 0`.)

### Dòng tổng kết sau khi thêm test
```
ℹ tests 13
ℹ suites 0
ℹ pass 10
ℹ fail 3
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
```
- 8 test cũ: **tất cả xanh**.
- 2 test mới cho `title: ''`: xanh (hành vi hiện tại đã chặn chuỗi rỗng).
- 3 test mới cho tiêu đề chỉ gồm khoảng trắng: **đỏ đúng lý do** (không phải lỗi cú pháp/import).

### Lỗi chính
- `tests/title-validation.test.js:20` — đặt đơn với `title: '   '`: `201 !== 400` (API vẫn nhận và lưu lịch).
- `tests/title-validation.test.js:28` — đặt lặp hằng tuần với `title: ' \t  '`: `201 !== 400` (API vẫn nhận và tạo chuỗi lịch).
- `tests/title-validation.test.js:32` — chuỗi lặp có tuần trùng với tiêu đề toàn khoảng trắng: `409 !== 400` (đi qua kiểm tra tiêu đề rồi mới báo trùng lịch).

Nguyên nhân nằm ở `server/index.js:117`: điều kiện `!title` chỉ bắt được chuỗi rỗng/`undefined`, không bắt được chuỗi chỉ gồm khoảng trắng.

### Commit bước đỏ
Theo `.agents/rules/testing.md` mục 1.4, đã commit riêng tệp test:
```
867b70e test: thêm test đỏ cho ràng buộc tiêu đề khi tạo lịch
```
`git diff HEAD~1 -- tests` chỉ có tệp `tests/title-validation.test.js` mới; `git status --short` chỉ còn `?? evidence/` (có sẵn từ trước, không đụng tới).

### Tệp dự kiến sửa ở bước xanh
- `server/index.js` — chỉnh kiểm tra `title` tại khối validate đầu vào (dòng 117) để từ chối `title` không phải chuỗi hoặc `title.trim() === ''` (áp dụng chung cho cả đặt đơn và đặt lặp hằng tuần, trước khi kiểm tra trùng lịch).

Xin xác nhận để tôi sửa mã nguồn tối thiểu và chạy lại toàn bộ `npm test`.
