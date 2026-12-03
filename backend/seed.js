require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Permission = require("./models/Permission");
const Role = require("./models/Role");
const User = require("./models/User");

const PERMISSIONS = [
  ["users:read", "Xem danh sách và chi tiết người dùng"],
  ["users:create", "Tạo người dùng"],
  ["users:update", "Sửa thông tin, khóa/mở khóa người dùng"],
  ["users:delete", "Xóa người dùng"],
  ["roles:read", "Xem vai trò và quyền của vai trò"],
  ["roles:create", "Tạo vai trò"],
  ["roles:update", "Sửa vai trò, thay bộ quyền của vai trò"],
  ["roles:delete", "Xóa vai trò"],
  ["roles:assign", "Gán / gỡ vai trò cho người dùng"],
  ["permissions:read", "Xem danh mục quyền"],
].map(([code, description]) => ({ code, resource: code.split(":")[0], action: code.split(":")[1], description }));

const ROLES = [
  { code: "super-admin", name: "Quản trị viên tối cao", isSystem: true, permissions: PERMISSIONS.map((p) => p.code) },
  {
    code: "user-manager", name: "Quản lý người dùng", isSystem: true,
    permissions: ["users:read", "users:create", "users:update", "roles:read", "roles:assign", "permissions:read"],
  },
  { code: "auditor", name: "Kiểm toán viên", isSystem: true, permissions: ["users:read", "roles:read", "permissions:read"] },
  { code: "member", name: "Thành viên", isSystem: true, permissions: [] },
  // Vai trò tự tạo (không phải hệ thống) — yêu cầu "Dữ liệu tối thiểu"
  { code: "tro-giang", name: "Trợ giảng", description: "Hỗ trợ xem danh sách người dùng", isSystem: false, permissions: ["users:read", "roles:read"] },
];

// Dữ liệu người dùng: lấy từ biến môi trường để không commit thông tin cá nhân / mật khẩu.
// Thành viên nhóm / bạn xung quanh bên dưới là dữ liệu giả; thay bằng người thật nếu có.
function buildUsers(env = process.env) {
  const sid = env.SEED_STUDENT_ID || "20235272";
  const adminPw = env.SEED_ADMIN_PASSWORD || "Admin@2026";
  const teacherPw = env.SEED_TEACHER_PASSWORD || "Teacher@2026";
  const phone = env.SEED_PHONE || null;
  const mail = (id) => `${id}@sis.hust.edu.vn`;
  return [
    { email: mail(sid), fullName: env.SEED_FULL_NAME || "Kieu Giang Bien", phone, password: adminPw, roles: ["super-admin"] },
    // Tài khoản cho giảng viên (mục 1.2 báo cáo)
    { email: "gv.admin@it4409.test", fullName: "GV Super Admin", password: teacherPw, roles: ["super-admin"] },
    { email: "gv.manager@it4409.test", fullName: "GV User Manager", password: teacherPw, roles: ["user-manager"] },
    { email: "gv.auditor@it4409.test", fullName: "GV Auditor", password: teacherPw, roles: ["auditor"] },
    { email: "gv.member@it4409.test", fullName: "GV Member", password: teacherPw, roles: ["member"] },
    // Dữ liệu GIẢ LẬP (tên/email không phải người thật; miền .test là tên miền dành riêng, không tồn tại)
    // Nhóm BTL
    { email: "tran.minh.quan@sis.demo.test", fullName: "Trần Minh Quân", phone: "+84901000001", password: teacherPw, roles: ["user-manager"] },
    { email: "le.thu.ha@sis.demo.test", fullName: "Lê Thu Hà", phone: "+84901000002", password: teacherPw, roles: ["auditor"] },
    // Các bạn xung quanh
    { email: "pham.duc.anh@sis.demo.test", fullName: "Phạm Đức Anh", phone: "+84901000003", password: teacherPw, roles: ["member"] },
    { email: "vu.khanh.linh@sis.demo.test", fullName: "Vũ Khánh Linh", phone: "+84901000004", password: teacherPw, roles: ["tro-giang"] },
  ];
}

// Dùng chung cho `node seed.js` và test tự động (kết nối do bên gọi lo)
async function runSeed(users = buildUsers()) {
  await Promise.all([Permission.deleteMany({}), Role.deleteMany({}), User.deleteMany({})]);
  await Promise.all([Permission.init(), Role.init(), User.init()]); // tạo unique index
  await Permission.insertMany(PERMISSIONS);
  const roles = await Role.insertMany(ROLES);
  const roleId = Object.fromEntries(roles.map((r) => [r.code, r._id]));
  for (const u of users) {
    await User.create({
      email: u.email,
      fullName: u.fullName,
      phone: u.phone ?? null,
      passwordHash: await bcrypt.hash(u.password, 10),
      roles: u.roles.map((code) => roleId[code]),
    });
  }
  return { permissions: PERMISSIONS.length, roles: roles.length, users: users.length };
}

module.exports = { runSeed, buildUsers, PERMISSIONS, ROLES };

if (require.main === module) {
  (async () => {
    await mongoose.connect(process.env.MONGODB_URI);
    const r = await runSeed();
    console.log(`Đã tạo ${r.permissions} quyền, ${r.roles} vai trò, ${r.users} người dùng.`);
    await mongoose.disconnect();
  })().catch((e) => { console.error(e); process.exit(1); });
}
