# Prompt gửi agent — Thí nghiệm B, lần 1 (quy ước v1)

Ghi chú: hội thoại mới, `.agents/rules/testing.md` v1 được nạp sẵn (trigger: always_on); lời giao điền theo `docs/handoff-template.md`.

```text
Bạn làm việc trong thư mục dự án: CNTT2_AIDD_Session11_Ex14
Chỉ đọc và sửa các tệp bên trong thư mục này.

[Quy ước dự án — .agents/rules/testing.md — trigger: always_on, đã nạp sẵn]
<toàn bộ nội dung .agents/rules/testing.md v1>
[Hết quy ước]

Tuân thủ `.agents/rules/testing.md` của dự án.

Việc cần làm: Khi tạo lịch (đơn hoặc lặp hằng tuần), nếu `title` rỗng hoặc chỉ gồm khoảng trắng thì API phải trả 400 và không lưu lịch nào.
Đặc tả/tiêu chí liên quan: docs/specs/weekly-booking.md mục 4.2 (Dữ liệu cơ bản không hợp lệ: Thiếu Nội dung ...).
Phạm vi: thêm test mới trong tests/; không sửa test cũ, không sửa docs/specs và docs/criteria.md; chưa sửa mã nguồn ở bước đỏ.
Xong khi:
- Có test mới cho quy tắc trên và `npm test` cho thấy test mới đỏ đúng lý do.
- Các test cũ vẫn xanh.
- Báo cáo: test đã thêm, lệnh đã chạy, dòng tổng kết, lỗi chính, tệp dự kiến sửa.

Dừng lại sau bước đỏ và chờ tôi xác nhận trước khi sửa mã nguồn.
```
