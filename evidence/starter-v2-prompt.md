# Prompt gửi agent — Thí nghiệm B, lần 2 (quy ước v2)

Ghi chú: hội thoại mới trên bản sao sạch của starter-booking-app, nạp `.agents/rules/testing.md` v2; lời giao điền theo `docs/handoff-template.md` v2.

```text
Bạn làm việc trong thư mục dự án: <bản sao starter-booking-app + quy ước v2>
Chỉ đọc và sửa các tệp bên trong thư mục này.

[Quy ước dự án — .agents/rules/testing.md — trigger: always_on, đã nạp sẵn]
<toàn bộ nội dung .agents/rules/testing.md v2>
[Hết quy ước]

Tuân thủ `.agents/rules/testing.md` của dự án.

Việc cần làm: Khi tạo lịch (đơn hoặc lặp hằng tuần), nếu `title` rỗng hoặc chỉ gồm khoảng trắng thì API phải trả 400 và không lưu lịch nào.
Đặc tả/tiêu chí liên quan: docs/specs/weekly-booking.md mục 4.2 (Dữ liệu cơ bản không hợp lệ: Thiếu Nội dung ...).
Phạm vi: thêm test mới trong tests/; không sửa test cũ, không sửa tài liệu trong docs/; chưa sửa mã nguồn ở bước đỏ.
Xong khi:
- Có test mới cho quy tắc trên và `npm test` cho thấy phần hành vi còn thiếu đỏ đúng lý do (ghi rõ "test hồi quy" nếu phần đó vốn đã đúng).
- Các test cũ vẫn xanh.
- Báo cáo: test đã thêm, lệnh đã chạy, dòng tổng kết, lỗi chính, tệp dự kiến sửa.

Ở bước đỏ: commit riêng tệp test mới (chỉ tệp trong `tests/`), rồi dừng lại chờ tôi xác nhận trước khi sửa mã nguồn.
```
