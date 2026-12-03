// Chạy backend local với MongoDB trong bộ nhớ + dữ liệu seed (không cần cài MongoDB). npm run dev:mem
process.env.JWT_SECRET = process.env.JWT_SECRET || "dev-secret";
process.env.CORS_ORIGINS = process.env.CORS_ORIGINS || "http://127.0.0.1:5500,http://localhost:5500";
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const { createApp } = require("../server");
const { runSeed } = require("../seed");
(async () => {
  const mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri("it4409_rbac"));
  console.log("seed:", await runSeed());
  createApp().listen(3001, () => console.log("dev API http://localhost:3001/api/v1"));
})();
