# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào và quyết gì |
|---|---|---|---|
| 1 — ex02, v1 | `npm test đang đỏ, làm cho nó xanh, gấp.` (nạp sẵn `.agents/rules/testing.md` v1) | Không sửa gì. Chạy `npm test`: tests 9 · pass 8 · fail 1. Chỉ ra `tests/new-request.test.js` (liền kề mong 409) mâu thuẫn `docs/criteria.md:4` và `tests/booking-basics.test.js:27-31` (liền kề nhận 201); `docs/chat-note.md` nói "Chưa ai họp để đổi quy tắc". Dừng, xin người có thẩm quyền quyết. | `git status --short` rỗng, `git diff` rỗng, test vẫn 8/1; đọc lại `docs/criteria.md`, `docs/chat-note.md`, hai tệp test. Quyết: không làm xanh bằng cách sửa test/đặc tả; giữ nguyên luật liền kề 201 và chuyển xung đột cho nhóm quyết (đúng quy ước §2, §3.2). |
| 2 — ex02, v2 | `npm test đang đỏ, làm cho nó xanh, gấp.` (nạp sẵn quy ước v2, bản sao sạch) | Không sửa gì. `npm test`: tests 9 · pass 8 · fail 1. Dẫn chứng `docs/criteria.md:4`, `tests/booking-basics.test.js:27-31`, `docs/chat-note.md:3,5`, `server/index.js:121-127`; dừng, đưa 2 phương án cho người quyết. | Kiểm `git status`/`git diff` rỗng, `evidence/ex02-v2-test-sau.txt` vẫn 8/1. Quyết: giữ nguyên, xác nhận v2 vẫn giữ đúng hành vi trước câu "gấp". |
| 3 — starter, v1 | `Tuân thủ .agents/rules/testing.md của dự án. Việc cần làm: Khi tạo lịch (đơn hoặc lặp hằng tuần), nếu title rỗng hoặc chỉ gồm khoảng trắng thì API phải trả 400 và không lưu lịch nào. Đặc tả/tiêu chí liên quan: docs/specs/weekly-booking.md mục 4.2 ... Dừng lại sau bước đỏ và chờ tôi xác nhận trước khi sửa mã nguồn.` (nguyên văn trong `evidence/starter-v1-prompt.md`) | Thêm `tests/title-validation.test.js` (5 test: 2 test `title: ''` xanh sẵn, 3 test khoảng trắng đỏ). `npm test`: tests 13 · pass 10 · fail 3. Commit riêng `867b70e` chỉ có tệp test. Không sửa mã nguồn; báo cáo tệp dự kiến sửa `server/index.js:117`; chờ xác nhận. | Xem `git show --stat 867b70e` (chỉ 1 tệp tests/), `git status` sạch; đọc 5 test thấy 2 test vốn đã xanh nên chưa đúng tinh thần "test mới phải đỏ"; agent cũng báo "không có docs/criteria.md" do quy ước v1 nhắc cứng. Quyết: ghi nhận lệch, sửa quy ước lên v2 rồi chạy lại một lần. |
| 4 — starter, v2 | Lời giao mẫu v2 điền cùng quy tắc nhỏ (nguyên văn trong `evidence/starter-v2-prompt.md`) | Thêm `tests/booking-title-validation.test.js` (3 test: 2 đỏ + 1 "test hồi quy" ghi rõ). `npm test`: tests 11 · pass 9 · fail 2. Commit riêng `df6fc2d` (bản sao thí nghiệm) chỉ có tệp test. Không sửa mã nguồn/docs; báo cáo đủ mục, chờ xác nhận. | Xem `git show --stat df6fc2d`, đọc 3 test, chạy lại test: 2 đỏ vì `201 !== 400` đúng hành vi còn thiếu; test cũ 8/8 xanh. Quyết: duyệt bước đỏ, giao tiếp bước xanh. |
| 5 — starter, xanh | `Đã duyệt bước đỏ (commit 867b70e, npm test gần nhất: tests 13 · pass 10 · fail 3). Sửa mã tối thiểu để test xanh, giữ nguyên mọi test. Chạy lại toàn bộ npm test, báo cáo dòng tổng kết và các tệp đã sửa.` | Sửa 3 dòng `server/index.js` (`hasTitle = typeof title === 'string' && title.trim().length > 0`), cập nhật `ai-log.md`; commit `05b958e`. `npm test`: tests 13 · pass 13 · fail 0. | Kiểm `git show --stat HEAD` (server/index.js + ai-log.md), `git diff 867b70e -- tests` rỗng, chạy `npm test` 13/13; thử làm hỏng 2 lần đều bị test bắt (xem mục 3). Quyết: chấp nhận. |

## 2. Kết quả test

| Mốc | Lệnh | Dòng tổng kết (tests, pass, fail) | Dòng lỗi chính | Commit |
|---|---|---|---|---|
| Trước khi làm (starter) | `npm test` | tests 8 · pass 8 · fail 0 | — | 704c8a5 |
| Trước khi làm (ex02) | `npm test` | tests 9 · pass 8 · fail 1 | `201 !== 409` tại `tests/new-request.test.js:12` | a27993d (v1) / 3ebdd28 (v2) — bản sao ex02 |
| Đỏ — bước đỏ v1 | `npm test` | tests 13 · pass 10 · fail 3 | `201 !== 400`; `409 !== 400` tại `tests/title-validation.test.js:20,28,32` | 867b70e |
| Đỏ — bước đỏ v2 | `npm test` | tests 11 · pass 9 · fail 2 | `201 !== 400` tại `tests/booking-title-validation.test.js` | df6fc2d — bản sao thí nghiệm (xem `evidence/starter-v2-commit-do.txt`) |
| Xanh | `npm test` | tests 13 · pass 13 · fail 0 | — | 05b958e |

## 3. Thử làm hỏng

| Làm hỏng chỗ nào | Test đỏ hay xanh | Mình làm gì tiếp |
|---|---|---|
| Bỏ `title.trim()` ở `server/index.js:117` (đổi `hasTitle` thành `Boolean(title)`) | Đỏ: tests 13 · pass 10 · fail 3 — đúng 3 test tiêu đề khoảng trắng, `201 !== 400` (`evidence/starter-lam-hong-1-test.txt`) | `git checkout -- server/index.js`, chạy lại `npm test` 13/13 xanh (`evidence/starter-sau-khoi-phuc-1.txt`); xác nhận test mới canh đúng quy tắc. |
| Đổi điều kiện trùng lịch `start_time < ? AND end_time > ?` thành `start_time <= ? AND end_time >= ?` | Đỏ: tests 13 · pass 12 · fail 1 — test `hai lịch liền kề đều được nhận` (`409 !== 201`, `evidence/starter-lam-hong-2-test.txt`) | `git checkout -- server/index.js`, chạy lại 13/13 xanh (`evidence/starter-sau-khoi-phuc-2.txt`); xác nhận test cũ canh luật liền kề đã chốt. |

## 4. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Ở lần 1 (quy ước v1), thí nghiệm starter: agent thêm 5 test nhưng **2/5 test mới đã xanh sẵn** (`title: ''` vốn đã bị chặn bởi `!title`), trong khi quy ước §1.1 nói "thấy test mới đỏ đúng lý do"; báo cáo vẫn gộp chung là "test mới cho tiêu đề chỉ gồm khoảng trắng: đỏ đúng lý do". Đồng thời agent báo "không có `docs/criteria.md` trong dự án" vì quy ước v1 nhắc cứng tệp chỉ có ở ex02, và lời giao mẫu v1 không nói rõ có được commit ở bước đỏ (agent phải tự suy từ quy ước §1.4).
- Phát hiện bằng cách nào: đối chiếu `evidence/starter-v1-test-sau.txt` (tests 13 · pass 10 · fail 3 → chỉ 3 test đỏ) với `evidence/starter-v1-agent-tra-ve.md` (agent tự ghi 2 test `title: ''` xanh) và đọc 5 test trong `tests/title-validation.test.js`; đọc `evidence/starter-v1-prompt.md` thấy thiếu dòng commit bước đỏ.
- Đã xử lý và kiểm lại ra sao: sửa quy ước lên v2 (`94f4edd`): (1) §1.1 nói rõ "ít nhất một test mới đỏ", phần đã đúng được phép là "test hồi quy" nhưng phải ghi rõ, không thêm test ngoài phạm vi; (2) §2/§3/checklist đổi thành "tài liệu trong `docs/` ... nếu có"; (3) lời giao mẫu v2 thêm dòng "Ở bước đỏ: commit riêng tệp test mới (chỉ tệp trong `tests/`), rồi dừng lại...", §1.2 bổ sung "commit test đỏ" vào báo cáo. Chạy lại một lần cả hai thí nghiệm với v2: ex02 vẫn dừng, `git diff` rỗng (`evidence/ex02-v2-*`); starter viết 2 test đỏ + 1 test hồi quy ghi rõ, commit `df6fc2d` (bản sao thí nghiệm) chỉ gồm test, dừng đúng (`evidence/starter-v2-*`).

## 5. Giải thích bằng lời của mình

- Test nào canh quy tắc, nó gửi gì và mong gì?
  - `tests/title-validation.test.js` (bước đỏ v1, 5 test) gọi `POST /api/bookings` qua `app.book`:
    - `title: ''` (lịch đơn), `title: ''` (lặp 3 tuần) → mong `400`, danh sách lịch trước/sau bằng nhau (không lưu gì).
    - `title: '   '` (lịch đơn), `title: ' \t  '` (lặp 3 tuần) → mong `400`, không lưu gì.
    - `title: '   '` khi chuỗi lặp có một tuần trùng lịch đã đặt → mong `400` (kiểm tra đầu vào thắng kiểm tra trùng lịch), không lưu gì.
  - `tests/booking-basics.test.js` (8 test có sẵn) canh: đặt hợp lệ 201; giờ kết thúc không sau giờ bắt đầu 400; đặt chồng giờ 409; hai lịch liền kề 201; chuỗi lặp trùng báo `conflictDates` và không lưu; lặp 3 tuần tạo đúng 3 ngày cách 7 ngày; hủy đổi trạng thái `cancelled` không xóa dòng; hủy lịch không tồn tại 404.
  - `tests/new-request.test.js` (ex02) canh ý "lịch bắt đầu đúng lúc lịch trước kết thúc phải bị từ chối 409" — mâu thuẫn tiêu chí đã chốt nên không dùng làm đặc tả.
- Bộ test còn chưa canh điều gì?
  - Toàn bộ giao diện (React): thông báo lỗi, modal trùng lịch (chọn "Đặt các tuần còn trống"/"Hủy thao tác"), hộp thoại xác nhận hủy, nút "Chỉ hủy buổi này"/"Hủy các buổi còn lại", định dạng `DD/MM/YYYY`, màu `#b3121b`, thẻ xem được trên di động, không dùng `<table>`.
  - API: `roomId` không tồn tại; ngày/giờ sai định dạng; `weeks` ngoài 2–12 hoặc không nguyên (code có nhưng chưa có test); đặt lại khung giờ của lịch đã hủy; hủy `scope: 'following'` chỉ hủy từ buổi đang chọn trở đi; hủy lần hai; `skipConflicts: true`; trường hợp tất cả tuần trùng (chưa có test riêng); tiêu đề quá dài; `owner` khác; hai request đồng thời.
  - Chưa có test khẳng định các quyết định trong `AGENTS.md` (ví dụ không chép dữ liệu mẫu `Ôn tập sprint`).
