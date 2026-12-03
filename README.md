# Ex. Fullstack RBAC – Quản lý người dùng và phân quyền

Node.js + Express 5 + MongoDB (Mongoose 9) · React 18 (CDN) + Axios · JWT Bearer · RBAC theo permission.

```
backend/    API (server.js, seed.js, models/, middleware/, routes/, utils/, test/)
frontend/   index.html (React CDN, Babel standalone)
postman/    RBAC.postman_collection.json (T01–T24) + build-collection.js
BAO-CAO.md  Bản nháp báo cáo theo mẫu của học phần (cần bạn hoàn thiện)
```

## Chạy local

```bash
cd backend
cp .env.example .env        # điền MONGODB_URI, JWT_SECRET, SEED_* (không commit .env)
npm install
npm run seed                # xóa và tạo lại permissions, roles, users
npm start                   # http://localhost:3001/api/v1
```

Frontend: mở `frontend/` bằng VS Code Live Server (`http://127.0.0.1:5500`) — không mở bằng `file://`
(origin `null` bị CORS chặn). `API_BASE` nằm ở đầu script trong `frontend/index.html`.

### Không có MongoDB? Dùng bản trong bộ nhớ

```bash
cd backend
npm run dev:mem             # MongoDB in-memory + seed + API :3001
npm test                    # 45 ca kiểm thử tự động (T01–T24 + quy tắc nghiệp vụ)
node test/postman-sim.js    # chạy collection Postman bằng bộ mô phỏng (cần dev:mem đang chạy)
```

Tài khoản mặc định khi seed (đổi bằng `SEED_*` trong `.env`):
`gv.admin@it4409.test`, `gv.manager@it4409.test`, `gv.auditor@it4409.test`, `gv.member@it4409.test`
— mật khẩu = `SEED_TEACHER_PASSWORD` (mặc định `Teacher@2026`, **đổi trước khi triển khai online**).

## Triển khai online (gợi ý)

| Thành phần | Nền tảng | Ghi chú |
|---|---|---|
| CSDL | MongoDB Atlas M0 | Network Access cho phép IP của host (hoặc `0.0.0.0/0` cho gói free) |
| Backend | Render Web Service | Root `backend`, build `npm install`, start `npm start`; env: `MONGODB_URI`, `JWT_SECRET`, `CORS_ORIGINS` (origin của Frontend), `ACCESS_TOKEN_TTL` |
| Frontend | GitHub Pages / Netlify | Sửa URL Backend ở nhánh `else` của `API_BASE` trong `frontend/index.html` |

Sau khi deploy Backend, chạy `npm run seed` một lần với `MONGODB_URI` của Atlas.

## Những điểm bảo mật đã làm (đối chiếu đề)

- JWT chỉ chứa `sub`; quyền tra lại từ CSDL ở **mỗi request** (BR-07) – `backend/middleware/auth.js`.
- Allow-list trường ở POST/PATCH (chống mass assignment); `passwordHash` có `select: false` và không bao giờ trả ra.
- Chống leo thang đặc quyền (BR-02), không tự khóa/xóa/gỡ vai trò của mình (BR-03), luôn còn super-admin active (BR-04).
- `q` được thoát ký tự đặc biệt trước khi vào `$regex`; ID sai định dạng trả 404 thay vì 500.
- CORS dùng danh sách trắng `CORS_ORIGINS`, mọi lỗi trả JSON thống nhất `{ error: { code, message, details? } }`.
