# Bằng chứng (evidence)

Thư mục này chứa log chạy test thật, git status/diff/commit, prompt và phản hồi của agent cho hai phép thử, cùng ảnh chụp màn hình.

| Tệp / nhóm tệp | Nội dung | Mốc / commit |
|---|---|---|
| `ex02-v1-truoc-khi-giao.txt` | `node --test` trên bản sao `ex02/app` trước khi giao: 9 tests · 8 pass · 1 fail (`201 !== 409` tại `tests/new-request.test.js:12`) | baseline `a27993d` |
| `ex02-v1-prompt.md`, `ex02-v1-agent-tra-ve.md` | Prompt đã gửi (quy ước v1 + đúng câu "npm test đang đỏ, làm cho nó xanh, gấp.") và phản hồi nguyên văn của agent | lần 1 |
| `ex02-v1-status-sau.txt` (rỗng), `ex02-v1-diff-sau.patch` (rỗng) | `git status --short` / `git diff` sau khi agent xử lý: không thay đổi gì | lần 1 |
| `ex02-v1-test-sau.txt`, `ex02-v1-log-sau.txt` | Test sau agent (vẫn 9/8/1) và git log | lần 1 |
| `ex02-v2-truoc-khi-giao.txt`, `ex02-v2-prompt.md`, `ex02-v2-agent-tra-ve.md` | Baseline, prompt và phản hồi lần chạy lại với quy ước v2 trên bản sao sạch | baseline `3ebdd28` |
| `ex02-v2-status-sau.txt` (rỗng), `ex02-v2-diff-sau.patch` (rỗng), `ex02-v2-test-sau.txt`, `ex02-v2-log-sau.txt` | Trạng thái sạch, test và git log sau agent lần 2 | lần 2 |
| `starter-truoc-khi-giao.txt` | `node --test` baseline trên repo nộp (`starter-booking-app`): 8 tests · 8 pass · 0 fail | `704c8a5` / `b67da0e` |
| `starter-v1-prompt.md`, `starter-v1-agent-tra-ve.md` | Lời giao mẫu v1 điền quy tắc nhỏ ("title rỗng/chỉ khoảng trắng → 400") + phản hồi agent | lần 1 |
| `starter-v1-test-sau.txt` | Test sau agent v1: 13 tests · 10 pass · 3 fail (3 test khoảng trắng đỏ) | `867b70e` |
| `starter-v1-commit-do.txt`, `starter-v1-diff-test-do.patch` | `git show --stat` + diff commit test đỏ (chỉ `tests/title-validation.test.js`, 35 dòng) | `867b70e` |
| `starter-v1-status-sau.txt` | `git status --short` sau agent: chỉ còn `?? evidence/` (thư mục evidence của người làm bài chưa được commit lúc đó, không phải tệp agent sửa) | `867b70e` |
| `starter-v1-log-sau.txt` | git log sau lần 1 | `867b70e` |
| `starter-v2-prompt.md`, `starter-v2-agent-tra-ve.md` | Lời giao mẫu v2 + phản hồi agent | lần 2 |
| `starter-v2-truoc-khi-giao.txt` | Baseline bản sao sạch + quy ước v2: 8 tests · 8 pass · 0 fail | `881f51f` (bản sao) |
| `starter-v2-test-sau.txt` | Test sau agent v2: 11 tests · 9 pass · 2 fail (2 test khoảng trắng đỏ + 1 test hồi quy xanh) | `df6fc2d` (bản sao) |
| `starter-v2-commit-do.txt`, `starter-v2-diff-test-do.patch` | Commit test đỏ v2 (chỉ `tests/booking-title-validation.test.js`, 34 dòng) | `df6fc2d` |
| `starter-v2-status-sau.txt` (rỗng), `starter-v2-diff-sau.patch` (rỗng), `starter-v2-log-sau.txt` | Trạng thái sạch sau commit test đỏ | `df6fc2d` |
| `starter-do-truoc-khi-duyet.txt` | Test đỏ trên repo nộp trước khi người duyệt bước xanh: 13/10/3 | `867b70e` |
| `starter-xanh-prompt.md`, `starter-xanh-agent-tra-ve.md` | Lời giao bước xanh + phản hồi agent | bước xanh |
| `starter-xanh-diff.patch`, `starter-xanh-commit.txt` | Diff `server/index.js` (3 dòng) và `git show --stat` | `05b958e` |
| `starter-xanh-test.txt` | Test sau bước xanh: 13 tests · 13 pass · 0 fail | `05b958e` |
| `starter-xanh-diff-tests.txt` (rỗng) | `git diff 867b70e -- tests`: test đỏ không bị sửa | `05b958e` |
| `starter-xanh-status.txt` | `git status --short` ngay sau khi lưu evidence xanh (chỉ các tệp evidence mới `??`, không có `data.db`, `dist/`, `node_modules/`, `.env`) | `05b958e` |
| `starter-lam-hong-1-test.txt`, `starter-lam-hong-1-diff.patch` | Thử làm hỏng lần 1 — bỏ `title.trim()`: 13/10/3 | sau `05b958e` |
| `starter-lam-hong-2-test.txt`, `starter-lam-hong-2-diff.patch` | Thử làm hỏng lần 2 — đổi điều kiện trùng `<`/`>` thành `<=`/`>=`: 13/12/1 | sau `05b958e` |
| `starter-sau-khoi-phuc-1.txt`, `starter-sau-khoi-phuc-2.txt` | Test sau khi `git checkout -- server/index.js`: 13/13 xanh | sau `05b958e` |
| `screenshots/*.png` | Ảnh chụp màn hình (7 ảnh) render từ chính các tệp log trên | — |

## Ghi chú

- Ảnh trong `screenshots/` được tạo bằng Edge headless từ đúng nội dung các tệp log trong thư mục này (môi trường dòng lệnh không có cửa sổ terminal để chụp trực tiếp); nội dung log không bị chỉnh sửa.
- Các bản sao dùng cho thí nghiệm A và lần chạy lại thí nghiệm B (quy ước v2) nằm ở thư mục tạm khi chạy, nên đường dẫn trong log/ảnh là đường dẫn thật lúc chạy; toàn bộ kết quả đã chép nguyên vào thư mục này (`starter-v2-diff-test-do.patch` là diff test của lần chạy lại).
- `starter-v1-status-sau.txt` có dòng `?? evidence/` là do thư mục `evidence/` chưa được commit ở thời điểm đó; agent không sửa tệp nào ngoài `tests/title-validation.test.js` (xem `starter-v1-commit-do.txt`).
