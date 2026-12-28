# Danh sách kiểm trước khi commit

Chạy tại thư mục dự án, đánh dấu đủ các mục dưới đây rồi mới commit:

- [ ] `npm test` xanh toàn bộ; chép dòng tổng kết (`tests ... pass ... fail 0`) vào `ai-log.md`.
- [ ] Nếu có bước đỏ: đã commit riêng tệp test (chỉ `tests/...`); `git show --stat HEAD` chỉ có tệp test, không gộp mã nguồn.
- [ ] `git diff -- tests` chỉ có test mới đúng yêu cầu; không sửa/xóa test cũ; không có `.skip`, `.only`, `todo`.
- [ ] `git status --short` không có `server/data.db`, `dist/`, `node_modules/`, `.env` hay khóa API.
- [ ] Đã đối chiếu tài liệu trong `docs/`: mã làm đúng quy tắc, không tự đổi đặc tả.
- [ ] `ai-log.md` đã ghi lời giao nguyên văn, kết quả agent, bạn kiểm gì và quyết gì.
- [ ] Commit message nói rõ bước (ví dụ `test: thêm test đỏ cho ...` hoặc `feat: ...`).
