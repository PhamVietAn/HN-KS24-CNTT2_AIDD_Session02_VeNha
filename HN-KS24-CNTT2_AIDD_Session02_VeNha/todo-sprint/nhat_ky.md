# Nhật ký giao việc: màn hình việc theo trạng thái

Thực hiện ngày 08/12/2026. Baseline: npm test in tests 14, pass 4, fail 10; sau đó git init và commit nguyên tệp phát. Không cài gói, không sửa test hay các tệp ngoài phạm vi.
A–C dùng Claude Code CLI, chế độ Tự nhận sửa file (acceptEdits), chỉ cấp Read/Edit; Codex đọc diff, chạy test, ghi nhật ký và commit sau khi kiểm tra. Mỗi phần một yêu cầu độc lập. Phần D dùng Codex theo điều chỉnh trực tiếp của người dùng: “phần D được dùng AI”; không ghi nhận là tự làm không dùng AI.
Trước mỗi phần chạy git status --short (rỗng) và git log --oneline -1. Nhật ký được ghi sau khi kiểm tra, không phải tệp do Claude đổi.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | 57fdbaa | Tự nhận sửa file (acceptEdits), Claude Code CLI | src/filters.js | tests 14, pass 7, fail 7 | Giữ | git status chỉ có src/filters.js; diff chỉ thay throw trong filterByStatus bằng chuẩn hóa status, filter với done === true và slice. 3 test A và 4 test cũ qua; lỗi chỉ B/C/D. node bổ sung: ' Done ' ra T3; false/thiếu done/'false'/1 chưa xong; undefined/null/42/status lạ trả mảng mới; frozen không bị sửa. Claude nói thiếu test A nhưng thực tế test/status.test.js có 3 test A, đã chạy và đọc kết quả. |
| 2 | B | 69ac059 | Tự nhận sửa file (acceptEdits), Claude Code CLI | src/report.js | tests 14, pass 9, fail 5 | Giữ | git status chỉ có src/report.js; diff thay throw bằng kiểm Date, ghép ngày qua getFullYear/getMonth/getDate, bỏ due trống, done === true, trim tên và đếm Map. Test B/A/cũ qua, lỗi chỉ C/D. node bổ sung PASS ở Asia/Bangkok, UTC, America/Los_Angeles, Pacific/Kiritimati: 07/12 09:00 ra Nam 2 và Chưa giao 1; 08/12 00:30 thêm Linh 1; due hôm nay/tương lai/trống không tính; now sai ném đúng lỗi; frozen không đổi; khóa __proto__/constructor đúng. |
| 3 | C | c2b9705 | Tự nhận sửa file (acceptEdits), Claude Code CLI | src/tasks.js | tests 14, pass 12, fail 2 | Giữ | git status chỉ có src/tasks.js; diff chỉ thay thân renameTask: kiểm kiểu/rỗng, trim, length > 60, some tìm id, map sao chép việc đích. 3 test C và test A/B/cũ qua; lỗi chỉ D. node bổ sung PASS: undefined/null/số/object/mảng/boolean/trắng ném đúng lỗi, đúng 60 nhận và 61 từ chối, T9/T10 báo đúng mã, task khác giữ tham chiếu, trường khác giữ nguyên, frozen không đổi cả khi lỗi. Claude nói thiếu test rename nhưng test/rename.test.js có 3 test C, đã chạy và xác minh. |
| 4 | D | cc206b9 | Auto (Codex trực tiếp, AI được người dùng cho phép) | src/tabs.js | tests 14, pass 14, fail 0 | Giữ | git status chỉ có src/tabs.js; diff chỉ thay thân renderTabs bằng chuẩn hóa current, đếm done === true, ba nhãn, ngoặc vuông và join dấu ·. Toàn bộ 14 test qua. node bổ sung PASS: ACTIVE ra Tất cả (6) · [Đang làm (5)] · Đã xong (1); Done có khoảng trắng, current sai kiểu/không biết về Tất cả; done false/thiếu/'false'/1 chưa xong; mảng rỗng và frozen đúng. D dùng AI theo yêu cầu cập nhật, không khai là tự viết. |

## Yêu cầu đã gửi

### Lượt 1

Chỉ làm Phần A trong repo todo-sprint hiện tại. Chỉ được sửa src/filters.js, chỉ thân hàm filterByStatus(tasks, status); không sửa hàm cũ, test, nhật ký hay tệp khác, không thêm/xóa tệp, không cài gói, không commit, không dùng agent phụ. done === true mới là đã xong; false, thiếu done, chuỗi 'false', số 1 đều chưa xong. status là chuỗi thì trim và chuyển chữ thường: all trả tất cả, active trả chưa xong, done trả đã xong. Giá trị khác, kể cả undefined, null, số trả tất cả không lỗi. Luôn trả mảng mới, giữ thứ tự, không sửa mảng hay task đầu vào. Dùng JavaScript có sẵn, không thư viện ngoài. Đọc mã và test hiện có rồi triển khai tối thiểu; tôi sẽ tự chạy npm test và kiểm tra diff sau khi bạn xong. Báo tệp đã đổi và giải thích ngắn.

### Lượt 2

Chỉ làm Phần B trong repo todo-sprint hiện tại. Chỉ sửa src/report.js, không sửa test/nhật ký/tệp khác, không tạo/xóa tệp, không cài gói, không commit, không dùng agent phụ. Triển khai countOverdueByAssignee(tasks, now): trả object thường, khóa tên người trim, giá trị số việc quá hạn; chỉ người có ít nhất 1 việc, rỗng trả {}. done === true mới xong, false/thiếu done/'false'/1 chưa xong. Quá hạn khi due dạng YYYY-MM-DD trước ngày địa phương của now; đúng hôm nay chưa quá hạn; due null/rỗng/thiếu không tính. Assignee trim, null/rỗng/toàn khoảng trắng/thiếu thành 'Chưa giao'. now phải là Date hợp lệ, nếu không ném Error('Thời điểm không hợp lệ'); dùng đúng now, không lấy đồng hồ hiện tại, không dùng ngày UTC để xác định hôm nay, phải đúng khi 00:30 và mọi múi giờ máy. Không thay đổi task/mảng/now đầu vào. Xử lý đúng cả tên người trùng khóa Object như '__proto__', 'constructor'. Dùng JS sẵn có không thư viện ngoài. Đọc mã và test rồi triển khai tối thiểu; tôi chạy npm test và kiểm diff sau. Báo tệp đã đổi.

### Lượt 3

Chỉ làm Phần C trong repo todo-sprint hiện tại. Chỉ sửa thân renameTask(list, id, newTitle) trong src/tasks.js, không sửa dữ liệu tasks/hàm markDone/exports hay tệp khác/test/nhật ký; không tạo/xóa tệp, không cài gói, không commit, không dùng agent phụ. Hàm trả mảng mới, việc có id khớp nghiêm ngặt có title là newTitle.trim(); giữ nguyên trường khác và các việc khác. Không thay đổi mảng hoặc task đầu vào, kể cả khi lỗi. Kiểm tra newTitle không phải chuỗi hoặc trim xong rỗng thì ném Error với đúng thông báo 'Tiêu đề phải là chuỗi khác rỗng'; trim xong dài hơn 60 ký tự thì ném Error('Tiêu đề tối đa 60 ký tự'); không tìm thấy id thì ném Error với thông báo 'Không có việc ' cộng id, ví dụ T9 -> 'Không có việc T9'. Chấp nhận đúng 60 ký tự. Không dùng thư viện ngoài. Đọc mã/test hiện có, triển khai tối thiểu và báo tệp đổi; tôi tự chạy npm test và đọc diff sau.

### Lượt 4


Trích nguyên văn yêu cầu phần D trong lượt người dùng giao lại bài:

Phần D. Dòng thẻ lọc
Tệp được sửa: src/tabs.js.
Hàm renderTabs(tasks, current) trả một chuỗi gồm ba thẻ theo thứ tự Tất cả, Đang làm, Đã xong; mỗi thẻ có số việc trong ngoặc tròn; giữa hai thẻ là · (khoảng trắng, dấu chấm giữa, khoảng trắng, như tiêu đề có sẵn của ứng dụng).
Thẻ đang chọn đặt trong ngoặc vuông. current hiểu như status của phần A: bỏ khoảng trắng hai đầu, không phân biệt hoa thường, giá trị khác thì chọn Tất cả.

Claude thực hiện trực tiếp phần này sau commit C; áp dụng quy ước chung done === true, không đổi đầu vào, chỉ sửa src/tabs.js và ghi nhật ký. Tổng cộng 3 lượt Claude A/B/C.

## Tự kiểm cuối bài

- Chạy node kiem_tra.mjs ở thư mục bài sau commit D: 14/15 mục đạt. Tất cả kiểm tra mã, phạm vi tệp, baseline, thứ tự commit, test tại từng commit, status sạch, mã commit và số test trong nhật ký đều đạt.
- npm test: tests 14, pass 14, fail 0. Các phép thử node bổ sung từng phần được ghi trong bảng; không thêm hoặc sửa tệp test.
- Các commit đã nhận: A 69ac059, B c2b9705, C cc206b9, D 121c1aa; điểm lưu đầu 57fdbaa.
- Tệp nộp: HN-KS24-CNTT2_AIDD_Session02_VeNha.zip, gồm thư mục todo-sprint và .git. 
