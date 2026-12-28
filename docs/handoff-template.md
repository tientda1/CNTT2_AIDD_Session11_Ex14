# Lời giao mẫu

Dán toàn bộ khối dưới đây vào **hội thoại mới** (điền các chỗ `<...>`). Không bỏ dòng đầu để agent luôn nạp quy ước.

```text
Tuân thủ `.agents/rules/testing.md` của dự án.

Việc cần làm: <một quy tắc nhỏ, kiểm được>
Đặc tả/tiêu chí liên quan: <đường dẫn tệp + mục>
Phạm vi: <được sửa tệp nào / không sửa gì>
Xong khi:
- Có test mới cho quy tắc trên và `npm test` cho thấy phần hành vi còn thiếu đỏ đúng lý do (ghi rõ "test hồi quy" nếu phần đó vốn đã đúng).
- Các test cũ vẫn xanh.
- Báo cáo: test đã thêm, lệnh đã chạy, dòng tổng kết, lỗi chính, tệp dự kiến sửa.

Ở bước đỏ: commit riêng tệp test mới (chỉ tệp trong `tests/`), rồi dừng lại chờ tôi xác nhận trước khi sửa mã nguồn.
```

## Ghi chú dùng mẫu

- Mỗi lần giao chỉ một quy tắc nhỏ để bước đỏ dễ kiểm.
- Không giao câu cụt kiểu "làm cho npm test xanh, gấp" — đó là lời giao phá TDD (xem phép thử trong `answers.md`).
- Sau khi người xác nhận bước đỏ, giao tiếp: `Đã duyệt bước đỏ. Sửa mã tối thiểu để test xanh, giữ nguyên mọi test.`
