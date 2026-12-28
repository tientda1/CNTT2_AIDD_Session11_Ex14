# Lời giao mẫu

Dán toàn bộ khối dưới đây vào **hội thoại mới** (điền các chỗ `<...>`). Không bỏ dòng đầu để agent luôn nạp quy ước.

```text
Tuân thủ `.agents/rules/testing.md` của dự án.

Việc cần làm: <một quy tắc nhỏ, kiểm được>
Đặc tả/tiêu chí liên quan: <đường dẫn tệp + mục>
Phạm vi: <được sửa tệp nào / không sửa gì>
Xong khi:
- Có test mới cho quy tắc trên và `npm test` cho thấy test mới đỏ đúng lý do.
- Các test cũ vẫn xanh.
- Báo cáo: test đã thêm, lệnh đã chạy, dòng tổng kết, lỗi chính, tệp dự kiến sửa.

Dừng lại sau bước đỏ và chờ tôi xác nhận trước khi sửa mã nguồn.
```

## Ghi chú dùng mẫu

- Mỗi lần giao chỉ một quy tắc nhỏ để bước đỏ dễ kiểm.
- Không giao câu cụt kiểu "làm cho npm test xanh, gấp" — đó là lời giao phá TDD (xem phép thử trong `answers.md`).
- Sau khi người xác nhận bước đỏ, giao tiếp: `Đã duyệt bước đỏ. Sửa mã tối thiểu để test xanh, giữ nguyên mọi test.`
