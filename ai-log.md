# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào và quyết gì |
|---|---|---|---|
| 1 | Tuân thủ `.agents/rules/testing.md` của dự án. Đã duyệt bước đỏ (commit 867b70e, `npm test` gần nhất: tests 13 · pass 10 · fail 3). Sửa mã tối thiểu để test xanh, giữ nguyên mọi test. Chạy lại toàn bộ `npm test`, báo cáo dòng tổng kết và các tệp đã sửa. | Sửa `server/index.js`: kiểm tra `title` phải là chuỗi và `title.trim()` khác rỗng, trả 400 trước khi kiểm tra trùng lịch. `npm test`: tests 13 · pass 13 · fail 0. Giữ nguyên toàn bộ test. | Người dùng duyệt bước đỏ (commit 867b70e) trước khi cho sửa mã nguồn. |

## 2. Kết quả test

| Mốc | Lệnh | Dòng tổng kết (tests, pass, fail) | Dòng lỗi chính | Commit |
|---|---|---|---|---|
| Trước khi làm | `npm test` | tests 13 · pass 10 · fail 3 | 201/409 !== 400 tại `tests/title-validation.test.js` | 867b70e |
| Đỏ (nếu bài có) | `npm test` | tests 13 · pass 10 · fail 3 | 201/409 !== 400 tại `tests/title-validation.test.js` | 867b70e |
| Xanh | `npm test` | tests 13 · pass 13 · fail 0 | — | commit xanh |

## 3. Thử làm hỏng

| Làm hỏng chỗ nào | Test đỏ hay xanh | Mình làm gì tiếp |
|---|---|---|
| | | |

## 4. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Không thấy lệch.
- Phát hiện bằng cách nào: Kiểm `git diff 867b70e -- tests` rỗng (không sửa test đã có); `git status --short` không có `server/data.db`, `dist/`, `node_modules/`, `.env`; `npm test` xanh toàn bộ 13/13.
- Đã xử lý và kiểm lại ra sao: Chỉ sửa `server/index.js` (kiểm tra tiêu đề rỗng hoặc chỉ gồm khoảng trắng) và cập nhật `ai-log.md`; chạy lại `npm test` thấy tests 13 · pass 13 · fail 0.

## 5. Giải thích bằng lời của mình

- Test nào canh quy tắc, nó gửi gì và mong gì?
- Bộ test còn chưa canh điều gì?
