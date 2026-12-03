# BÁO CÁO CÁ NHÂN – BÀI TẬP FULLSTACK RBAC (IT4409)

> **BẢN NHÁP.** Các phần kỹ thuật đã được điền theo mã nguồn trong thư mục này. Mọi chỗ `⟦…⟧` là việc **bạn phải tự làm**
> (thông tin cá nhân, ảnh chụp trên bản online, số liệu đo thật, nhật ký/commit thật, và toàn bộ **mục 8**).
> Theo hướng dẫn của đề, mục 8 không được dùng AI viết thay; mục 9 phải khai báo trung thực.
> Chuyển sang Word theo file mẫu, rồi nộp PDF `MSSV_HoTen_Ex4_RBAC.pdf`.

| Thông tin | Nội dung |
|---|---|
| Họ và tên | ⟦…⟧ |
| MSSV | ⟦…⟧ |
| Lớp / Mã lớp | ⟦…⟧ |
| Email sinh viên | ⟦MSSV@sis.hust.edu.vn⟧ |
| Nhóm BTL | ⟦…⟧ |
| Giảng viên | ⟦…⟧ |
| Ngày nộp | ⟦dd/mm/yyyy⟧ |

## 1. Thông tin nộp bài

### 1.1. Đường dẫn

| Hạng mục | Đường dẫn | Ghi chú |
|---|---|---|
| Repository | https://github.com/BienKieu1411/it4409-ex-rbac | Public |
| Commit được chấm | ⟦hash đầy đủ của commit cuối trước hạn (`git rev-parse HEAD`)⟧ | Commit cuối trước hạn |
| Frontend (online) | https://bienkieu.id.vn/frontend/ | GitHub Pages |
| Backend – Base URL | https://it4409-rbac-api.onrender.com/api/v1 | `/health` kiểm tra sống |
| Postman collection | `postman/RBAC.postman_collection.json` | T01–T24 |
| Video demo | ⟦không bắt buộc⟧ | |

### 1.2. Tài khoản cho giảng viên

Tạo bằng `npm run seed` với `SEED_TEACHER_PASSWORD` do bạn đặt (không dùng mật khẩu cá nhân).

| Vai trò | Email | Mật khẩu |
|---|---|---|
| super-admin | gv.admin@it4409.test | ⟦…⟧ |
| user-manager | gv.manager@it4409.test | ⟦…⟧ |
| auditor | gv.auditor@it4409.test | ⟦…⟧ |
| member | gv.member@it4409.test | ⟦…⟧ |

### 1.3. Môi trường

| Thành phần | Phiên bản / Dịch vụ |
|---|---|
| Node.js (máy phát triển) | v26.13.1 |
| Express / Mongoose (package.json) | express ^5.3.0, mongoose ^9.13.2 |
| CSDL | MongoDB Atlas, cluster `BienKieu` (gói Free/M0, AWS) ⟦ghi region⟧ |
| Nơi chạy Backend | Render – Web Service (gói Free) |
| Nơi chạy Frontend | GitHub Pages (domain bienkieu.id.vn) |

## 2. Tổng quan kết quả

### 2.1. Bảng hoàn thành chức năng

Trạng thái dựa trên kiểm thử **local** (45 ca tự động đạt, collection Postman 38/38 request đạt qua bộ mô phỏng, kiểm tra giao diện thủ công trên 3 vai trò). Mục 16 phụ thuộc việc bạn triển khai.

| # | Chức năng | Trạng thái | Ghi chú |
|---|---|---|---|
| 1 | Đăng nhập POST /auth/tokens, GET /me | Hoàn thành | |
| 2 | Middleware authenticate, requirePermission ở mọi endpoint | Hoàn thành | |
| 3 | GET /users: tìm kiếm, lọc, sắp xếp, phân trang | Hoàn thành | |
| 4 | POST /users (allow-list, mật khẩu mạnh, vai trò mặc định, chống leo thang) | Hoàn thành | |
| 5 | PATCH /users/:userId (BR-03, BR-04) | Hoàn thành | |
| 6 | DELETE /users/:userId (xóa mềm) | Hoàn thành | |
| 7 | Gán / gỡ vai trò (idempotent, chống leo thang) | Hoàn thành | |
| 8 | CRUD vai trò, thay bộ quyền, BR-05, BR-06 | Hoàn thành | |
| 9 | GET /permissions, GET /roles/:roleId/permissions | Hoàn thành | |
| 10 | Định dạng lỗi thống nhất, đúng mã trạng thái | Hoàn thành | |
| 11 | Frontend: đăng nhập, Axios interceptor, 401 tập trung | Hoàn thành | |
| 12 | Frontend: hiển thị theo quyền | Hoàn thành | |
| 13 | Frontend: trang Người dùng, modal Thêm/Sửa, modal Gán vai trò | Hoàn thành | |
| 14 | Frontend: trang Vai trò, modal Vai trò | Hoàn thành | |
| 15 | Responsive (< 768px) | ⟦Hoàn thành / kiểm tra lại⟧ | Cần chụp S14 để xác nhận |
| 16 | Triển khai online (Frontend + Backend + CSDL) | Hoàn thành | Pages + Render + Atlas; /health và T01–T24 đạt trên bản online |
| 17 | Phần mở rộng | ⟦Chưa làm / tên chức năng⟧ | Mặc định chưa làm |

### 2.2. Tóm tắt (5–8 câu)

⟦Viết bằng lời của bạn: đã xây dựng gì, phần nào tự tin nhất, phần nào còn yếu, giới hạn của sản phẩm.⟧

## 3. Quá trình phát triển

### 3.1. Nhật ký thực hiện (tối thiểu 6 dòng, ghi theo thực tế)

| Ngày | Công việc | Thời gian (giờ) | Commit | Khó khăn |
|---|---|---|---|---|
| ⟦dd/mm⟧ | ⟦…⟧ | ⟦…⟧ | ⟦…⟧ | ⟦…⟧ |

### 3.2. Lịch sử commit

```
git log --oneline --date=short --pretty=format:"%h %ad %s"
```

⟦dán kết quả (tối thiểu 10 commit có nội dung)⟧

### 3.3. Cấu trúc thư mục thực tế

```

├── README.md
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── server.js            createApp(), CORS, error handler
│   ├── seed.js              permissions, roles, users
│   ├── middleware/
│   │   ├── auth.js          authenticate, requirePermission
│   │   └── loaders.js       loadUser, loadRole
│   ├── models/              Permission.js, Role.js, User.js
│   ├── routes/              auth.js, users.js, roles.js, permissions.js
│   ├── utils/               http.js, rbac.js
│   └── test/                run.js (45 ca), dev.js, postman-sim.js
├── frontend/index.html
└── postman/                 RBAC.postman_collection.json, build-collection.js
```

## 4. Kiến trúc và thiết kế đã hiện thực

### 4.1. Sơ đồ triển khai

⟦ẢNH S00: tự vẽ – Trình duyệt → Frontend (⟦tên miền⟧) → Backend (⟦tên miền⟧/api/v1) → MongoDB Atlas; đánh dấu preflight CORS OPTIONS giữa trình duyệt và Backend.⟧

### 4.2. Khác biệt so với đề bài

| # | Đặc tả | Đã làm | Lý do |
|---|---|---|---|
| 1 | `server.js` tự `listen` | Tách `createApp()` và chỉ `listen` khi chạy trực tiếp | Cho phép test tự động dùng cùng app |
| 2 | `validate` của Mongoose chạy khi `create` | Gọi `await doc.validate()` trước khi kiểm tra vai trò/trùng email | Trả 400 trước 403/409 theo thứ tự hợp lý |
| 3 | `GET /health` không có trong đề | Thêm `/health` | Dùng cho kiểm tra sống của host |
| 4 | Vai trò mặc định `member` khi không gửi `roleIds` | Giống đề | – |
| 5 | Ghi chú thêm | ⟦bổ sung nếu bạn sửa thêm⟧ | |

### 4.3. Bản đồ endpoint → mã nguồn (theo mã hiện tại, cập nhật số dòng theo commit chấm)

| Endpoint | Vị trí | Permission |
|---|---|---|
| POST /auth/tokens | backend/routes/auth.js:11 | công khai |
| GET /me | backend/routes/auth.js:35 | đã đăng nhập |
| GET /users | backend/routes/users.js:20 | users:read |
| POST /users | backend/routes/users.js:49 | users:create (+ roles:assign nếu có roleIds) |
| GET /users/:userId | backend/routes/users.js:100 | users:read |
| PATCH /users/:userId | backend/routes/users.js:103 | users:update |
| DELETE /users/:userId | backend/routes/users.js:134 | users:delete |
| GET /users/:userId/roles | backend/routes/users.js:144 | users:read |
| PUT /users/:userId/roles/:roleId | backend/routes/users.js:150 | roles:assign |
| DELETE /users/:userId/roles/:roleId | backend/routes/users.js:159 | roles:assign |
| GET /roles | backend/routes/roles.js:32 | roles:read |
| POST /roles | backend/routes/roles.js:54 | roles:create |
| GET /roles/:roleId | backend/routes/roles.js:82 | roles:read |
| PATCH /roles/:roleId | backend/routes/roles.js:87 | roles:update |
| DELETE /roles/:roleId | backend/routes/roles.js:100 | roles:delete |
| GET /roles/:roleId/permissions | backend/routes/roles.js:108 | roles:read |
| PUT /roles/:roleId/permissions | backend/routes/roles.js:117 | roles:update |
| GET /permissions | backend/routes/permissions.js:9 | permissions:read |

## 5. Triển khai online

### 5.1. Lựa chọn nền tảng

- **CSDL:** MongoDB Atlas gói Free (M0), vì đề dùng MongoDB và gói này miễn phí; giới hạn dung lượng nhỏ nhưng dư cho bài này.
- **Backend:** Render Web Service gói Free, đọc `render.yaml` (Blueprint) từ GitHub nên mỗi lần push là tự deploy. Giới hạn: instance **tự ngủ khi không có truy cập** và request đầu tiên sau đó mất tới khoảng 50 giây.
- **Frontend:** GitHub Pages sẵn có (domain `bienkieu.id.vn`), vì `index.html` là trang tĩnh không cần build.
- ⟦Bạn viết thêm: bạn đã xử lý hay chấp nhận việc server ngủ thế nào (vd. mở trang trước khi demo).⟧

### 5.2. Biến môi trường trên host (chỉ ghi tên, không ghi giá trị)

| Tên biến | Mục đích | Local khác host thế nào |
|---|---|---|
| MONGODB_URI | Chuỗi kết nối MongoDB | Local/Atlas test → Atlas production, user riêng |
| JWT_SECRET | Khóa ký JWT | Chuỗi ngẫu nhiên dài, khác local |
| CORS_ORIGINS | Danh sách origin Frontend được phép | `http://127.0.0.1:5500` → origin thật của Frontend |
| ACCESS_TOKEN_TTL | Thời hạn token (giây) | Giống nhau (3600) |
| PORT | Cổng lắng nghe | Host tự cấp |

### 5.3. Các bước triển khai

1. Atlas: tạo database user `bienkieu` (quyền readWriteAnyDatabase) và thêm `0.0.0.0/0` vào Network Access (Render gói Free không có IP cố định).
2. Render: New → Blueprint → chọn repo; `render.yaml` đặt `rootDir: backend`, Build `npm install`, Start `npm start`, health check `/health`; `JWT_SECRET` tự sinh, `MONGODB_URI` dán tay.
3. Máy cá nhân: điền `backend/.env` bằng chuỗi Atlas rồi chạy `npm run seed` để nạp quyền, vai trò và người dùng.
4. Frontend biết URL Backend qua hằng `API_BASE` đầu script trong `frontend/index.html` (nhánh khi không chạy trên localhost).
5. `CORS_ORIGINS` trên Render là `https://bienkieu.id.vn` (origin của Frontend).

⟦ẢNH S01: trang quản lý Backend trên host, thấy trạng thái và commit hash.⟧
⟦ẢNH S02: MongoDB Atlas – Network Access và collection users (passwordHash đã băm, roles là mảng ObjectId).⟧

### 5.4. Sự cố khi triển khai

| Hạng mục | Nội dung |
|---|---|
| Triệu chứng | Render deploy **Failed**; log: `MongoDB Error: The \`uri\` parameter to \`openUri()\` must be a string, got "undefined"`, sau đó (khi đã có biến) `MongoDB Error: bad auth : authentication failed` |
| Cách tìm nguyên nhân | Đọc Application logs trên Render; chạy `npm run seed` ở máy với cùng chuỗi để tách lỗi do mật khẩu hay do host |
| Nguyên nhân gốc | (1) `MONGODB_URI` để trống ở màn hình Blueprint (biến `sync: false`). (2) Mật khẩu của database user trong chuỗi không khớp mật khẩu trên Atlas; sửa `.env` ở máy không làm đổi biến trên Render |
| Cách sửa | Đặt lại mật khẩu user trên Atlas, cập nhật `MONGODB_URI` ở Environment của Render rồi Save, rebuild, and deploy; `/health` trả `{"status":"ok"}` |

### 5.5. Số liệu đo trên bản online (DevTools → Network, Disable cache)

| Phép đo | Kết quả | Thời điểm |
|---|---|---|
| Request đầu tiên sau > 15 phút không truy cập | ⟦… giây⟧ | ⟦…⟧ |
| POST /auth/tokens | ~1,3–1,7 s (đo bằng dòng lệnh, 2 lần) ⟦đo lại bằng DevTools⟧ | 03/12/2026 ~11:18 |
| GET /users?page=1&limit=10 | ~1,0–1,3 s, 2,9 KB (dòng lệnh) ⟦đo lại bằng DevTools⟧ | 03/12/2026 ~11:18 |
| GET /users?page=1&limit=100 | ~0,9 s, 2,9 KB (dòng lệnh; chỉ có 9 người dùng nên số bản ghi không đổi) | 03/12/2026 ~11:18 |
| Số request OPTIONS khi mở trang Người dùng rồi khóa 1 người | ⟦…⟧ | ⟦…⟧ |

⟦Nhận xét: vì sao limit=100 nặng hơn limit=10? Preflight xuất hiện ở request nào, vì sao?⟧

## 6. Minh họa kết quả (chụp trên bản online, thấy thanh địa chỉ và dữ liệu của chính bạn)

| Ảnh | Nội dung cần chụp |
|---|---|
| S03 | Đăng nhập sai mật khẩu: thông báo lỗi + DevTools thấy POST /auth/tokens trả 401 |
| S04 | Đăng nhập super-admin: header hiển thị họ tên, email, vai trò |
| S05 | user-manager: không có nút Xóa, có nút Vai trò; dòng của chính mình có nút Khóa bị vô hiệu |
| S06 | member: chỉ có tab "Hồ sơ của tôi", quyền hiệu lực trống |
| S07 | Danh sách người dùng đang lọc/tìm kiếm, thấy phân trang |
| S08 | Modal Thêm người dùng: lỗi validation dưới từng ô + lỗi trùng email từ server |
| S09 | Modal Gán vai trò: vai trò vượt quyền bị vô hiệu; badge cập nhật sau khi lưu |
| S10 | Trang Vai trò: vai trò tự tạo, số quyền, số người dùng; modal sửa theo nhóm resource |
| S11 | Xóa vai trò đang dùng → 409 ROLE_IN_USE, DevTools thấy response body |
| S12 | DevTools: preflight OPTIONS của PATCH/DELETE với header Access-Control-Allow-* |
| S13 | DevTools: header Authorization: Bearer … (che phần lớn token) |
| S14 | Giao diện điện thoại (giả lập thiết bị) |

⟦Dưới mỗi ảnh viết 1–2 câu: ảnh chứng minh điều gì.⟧

## 7. Kiểm thử

### 7.1. Postman T01–T24 trên bản online

⟦ẢNH S15: Collection Runner với baseUrl là Backend online.⟧

Cột "Kết quả local" dưới đây lấy từ lần chạy tự động trên máy (`npm test`, 45/45 đạt). Cột cuối ghi kết quả chạy collection trên bản online bằng bộ mô phỏng (38/38 request). **Bạn nên chạy lại bằng Postman Collection Runner thật và chụp S15.**

| # | Kỳ vọng | Kết quả local | Online (bạn điền) |
|---|---|---|---|
| T01 | 401 UNAUTHENTICATED | 401 UNAUTHENTICATED – đạt | Đạt (chạy trên bản online) |
| T02 | 403 FORBIDDEN | 403 FORBIDDEN – đạt | Đạt (chạy trên bản online) |
| T03 | 200, meta đúng | 200 – đạt | Đạt (chạy trên bản online) |
| T04 | 200, chỉ bản ghi khớp | 200 – đạt | Đạt (chạy trên bản online) |
| T05 | 400 INVALID_QUERY_PARAMETER | 400 – đạt | Đạt (chạy trên bản online) |
| T06 | 201, Location, không passwordHash | 201 – đạt | Đạt (chạy trên bản online) |
| T07 | 409 EMAIL_ALREADY_EXISTS | 409 – đạt | Đạt (chạy trên bản online) |
| T08 | 400 WEAK_PASSWORD | 400 – đạt | Đạt (chạy trên bản online) |
| T09 | 403 PRIVILEGE_ESCALATION | 403 – đạt | Đạt (chạy trên bản online) |
| T10 | 200, trường khác giữ nguyên | 200 – đạt | Đạt (chạy trên bản online) |
| T11 | 400 FIELD_NOT_ALLOWED | 400 – đạt | Đạt (chạy trên bản online) |
| T12 | 403 SELF_ACTION_FORBIDDEN | 403 – đạt | Đạt (chạy trên bản online) |
| T13 | 204, 204, không trùng | 204, 204 – đạt | Đạt (chạy trên bản online) |
| T14 | 403 PRIVILEGE_ESCALATION | 403 – đạt | Đạt (chạy trên bản online) |
| T15 | 403 ngay sau khi gỡ vai trò | 403 – đạt | Đạt (chạy trên bản online) |
| T16 | 403 FORBIDDEN | 403 – đạt | Đạt (chạy trên bản online) |
| T17 | 204; GET → 404; đăng nhập → 401 | 204/404/401 – đạt | Đạt (chạy trên bản online) |
| T18 | 404 USER_NOT_FOUND | 404 – đạt | Đạt (chạy trên bản online) |
| T19 | 409 ROLE_CODE_EXISTS | 409 – đạt | Đạt (chạy trên bản online) |
| T20 | 409 SYSTEM_ROLE_PROTECTED | 409 – đạt | Đạt (chạy trên bản online) |
| T21 | 409 ROLE_IN_USE | 409 – đạt | Đạt (chạy trên bản online) |
| T22 | 400 PERMISSION_NOT_FOUND | 400 – đạt | Đạt (chạy trên bản online) |
| T23 | 403 (X-User-Role vô tác dụng) | 403 – đạt | Đạt (chạy trên bản online) |
| T24 | 400 MALFORMED_JSON | 400 – đạt | Đạt (chạy trên bản online) |

### 7.2. Các test chưa đạt

⟦"Đạt toàn bộ" hoặc nguyên nhân + hướng sửa, dựa trên lần chạy online của bạn.⟧

### 7.3. Kiểm thử bảo mật thủ công (member gọi POST /users bằng fetch trong Console)

⟦ẢNH S16: Console hiển thị `403` và body lỗi.⟧

⟦Kết quả có như mong đợi không? Thí nghiệm chứng minh điều gì về việc ẩn nút trên giao diện?⟧

## 8. Phân tích và giải thích

> **Phần này phải do bạn tự viết** (40% điểm, có vấn đáp). Dưới đây chỉ là **chỉ dẫn tra cứu trong mã của bạn**, không phải câu trả lời.

- **Câu 1** – Thứ tự request `PUT /users/:userId/roles/:roleId`: `server.js` (CORS → `express.json`) → `routes/users.js` `router.use(authenticate)` → `requirePermission("roles:assign")` → `loadUser` → `loadRole` → handler. Bạn tự điền bảng file:dòng, thêm `console.log(req.permissions)` tạm thời để chụp S17, rồi xóa log. Tự trả lời: nếu gán super-admin thì dừng ở đâu, mã gì, vì sao?
- **Câu 2** – Chọn (a) hoặc (b), làm ở local, chụp S18 trước/sau khi khôi phục, tự đối chiếu với T-case nào phát hiện được.
- **Câu 3** – Chọn đoạn mã khó nhất do bạn thấy (≤ 20 dòng) và giải thích bằng lời bạn; nêu commit sửa thật.
- **Câu 4** – Tự liệt kê mọi nơi trả 401/403 (gợi ý tìm: `grep -n "401\|403" -r backend`), và chỗ xử lý 401/403 ở `frontend/index.html`.
- **Câu 5** – Làm thí nghiệm hai cửa sổ trên bản online, chụp S19; giải thích dòng code khiến quyền có hiệu lực ngay.
- **Câu 6** – Một lỗi thật bạn gặp (không trùng mục 5.4): triệu chứng, giả thuyết, công cụ, nguyên nhân gốc, commit sửa.
- **Câu 7** – Một quyết định thiết kế bạn tự cân nhắc (token ở sessionStorage hay localStorage, v.v.).
- **Câu 8** – CORS: origin Frontend thật, giá trị `CORS_ORIGINS`, header `Access-Control-*` ở S12, thử gọi từ trang khác và so sánh với Postman.
- **Câu 9** – Mở rộng "quản lý theo khoa": tự phân tích file/hàm cần sửa, trường dữ liệu, permission, thay đổi quy tắc chống leo thang, rủi ro.
- **Câu 10** – Ít nhất 3 hạn chế thật của sản phẩm và cách khắc phục.

## 9. Khai báo sử dụng AI

| # | Công cụ | Mục đích | Nội dung hỏi | AI trả lời | Bạn kiểm chứng/chỉnh sửa gì | File/commit |
|---|---|---|---|---|---|---|
| 1 | Claude Code | Sinh mã nguồn Backend (models, middleware, routes, utils, seed), Frontend `index.html`, bộ test tự động, Postman collection, bản nháp báo cáo | Giao toàn bộ đề bài Ex. Fullstack RBAC | Toàn bộ mã trong `` | ⟦bạn phải ghi trung thực những gì đã tự đọc, chạy, sửa⟧ | `**` |

⟦Có lần nào AI gợi ý sai/không phù hợp đề không? Bạn phát hiện bằng cách nào?⟧

> **Lưu ý trung thực:** đề cấm "yêu cầu AI sinh toàn bộ code". Bản mã này do AI tạo; bạn cần đọc hiểu từng phần, ghi nhận đúng vào mục 9, và cân nhắc với quy định của giảng viên trước khi nộp.

## 10. Tự đánh giá và bài học

### 10.1. Tự chấm

| Tiêu chí | Tối đa | Tự chấm | Căn cứ |
|---|---|---|---|
| Xác thực | 1.0 | ⟦…⟧ | ⟦…⟧ |
| Người dùng | 2.0 | ⟦…⟧ | ⟦…⟧ |
| RBAC Backend | 2.0 | ⟦…⟧ | ⟦…⟧ |
| Vai trò | 1.0 | ⟦…⟧ | ⟦…⟧ |
| Chuẩn API | 1.0 | ⟦…⟧ | ⟦…⟧ |
| Frontend | 2.0 | ⟦…⟧ | ⟦…⟧ |
| Postman, dữ liệu, vấn đáp | 1.0 | ⟦…⟧ | ⟦…⟧ |
| Cộng điểm (mở rộng, online) | +1.0 | ⟦…⟧ | ⟦…⟧ |

### 10.2. Bài học

⟦Ba điều bạn hiểu rõ hơn, mỗi điều gắn với tình huống cụ thể bạn đã gặp.⟧

## Cam kết

Tôi cam kết báo cáo và mã nguồn nộp kèm là kết quả làm việc của cá nhân tôi; mọi sự hỗ trợ (bạn bè, tài liệu, công cụ AI) đã được khai báo đầy đủ ở mục 9. ⟦Chỉ ký khi điều này đúng với thực tế.⟧

Hà Nội, ngày ⟦dd⟧ tháng ⟦mm⟧ năm ⟦yyyy⟧ — ⟦Họ và tên⟧
