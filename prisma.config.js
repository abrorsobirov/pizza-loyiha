import { defineConfig } from "prisma/config";

// Jadvallarni yaratish uchun to'g'ridan-to'g'ri ulanish ishlatiladi
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: {
    url:
      process.env.DATABASE_URL_UNPOOLED ||
      process.env.DATABASE_URL ||
      "postgresql://localhost:5432/pizza",
  },
});
