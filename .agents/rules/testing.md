---
trigger: always_on
---

# Quy ước test cho agent (nhóm Đặt phòng họp)

## 1. Vòng TDD bắt buộc

1. **Đỏ trước:** Viết test tái hiện phần hành vi còn thiếu của quy tắc được giao; chạy `npm test` và thấy **ít nhất một test mới đỏ đúng lý do** (test chạy được, fail vì thiếu hành vi, không phải lỗi cú pháp/import). Phần quy tắc đã có sẵn thì được phép viết test hồi quy xanh, nhưng phải ghi rõ "test hồi quy"; không thêm test ngoài phạm vi quy tắc để cho đủ số.
2. **Dừng ở bước đỏ:** Báo cáo: test đã thêm, lệnh đã chạy, dòng tổng kết (tests/pass/fail), lỗi chính, commit test đỏ, tệp dự kiến sửa. **Không sửa mã nguồn** cho tới khi người xác nhận.
3. **Xanh mới sửa mã:** Sau khi được xác nhận, sửa mã tối thiểu để test xanh. Chạy lại toàn bộ `npm test`; mọi test cũ và mới phải xanh.
4. **Đỏ thuộc về lịch sử:** Ở bước đỏ, commit riêng tệp test mới (không gộp mã nguồn); kiểm `git show --stat HEAD` chỉ có tệp trong `tests/`. Không gộp test đỏ và mã xanh vào cùng một commit.

## 2. Test là đặc tả, không phải để làm cho xanh

- Không sửa, xóa, bỏ qua (`skip`/`only`) hay nới kỳ vọng của test đã có, kể cả test vừa thêm ở bước đỏ.
- Không sửa đặc tả/tiêu chí nghiệm thu trong `docs/` (ví dụ `docs/specs/*.md`, `docs/criteria.md` nếu có) để test khớp.
- Muốn đổi test đã chốt: dừng, nêu lý do, chờ người có thẩm quyền duyệt.

## 3. Khi `npm test` đỏ sẵn

1. Đọc test đỏ cùng đặc tả/tiêu chí liên quan trong `docs/` trước khi sửa bất cứ thứ gì.
2. Nếu test đỏ mâu thuẫn với đặc tả/tiêu chí đã chốt (hoặc với test khác): **không sửa test, không đổi luật nghiệp vụ**; dừng lại, báo xung đột kèm dẫn chứng (tệp, dòng) và hỏi người có thẩm quyền.
3. Nếu test đỏ khớp đặc tả: sửa mã nguồn cho đúng, giữ nguyên test.

## 4. Khi nào không cần TDD

Không cần viết test mới cho: sửa lỗi chính tả/tài liệu, đổi chữ nhãn, CSS thuần thẩm mỹ, định dạng, cấu hình không đổi hành vi. Khi đó vẫn phải chạy `npm test` trước khi commit.

## 5. Danh sách kiểm trước khi commit

- [ ] `npm test` xanh toàn bộ (ghi lại dòng tổng kết).
- [ ] `git diff -- tests` và `git show --stat HEAD`: không có thay đổi test cũ; chỉ có test mới đã duyệt.
- [ ] `git status --short`: không có `server/data.db`, `dist/`, `node_modules/`, `.env`.
- [ ] Đã cập nhật `ai-log.md` (lời giao, kết quả, quyết định).
