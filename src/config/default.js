import { createHash } from "node:crypto";

const env = process.env;
const botToken = (env.BOT_TOKEN || "").trim();
const adminPassword = env.ADMIN_PASSWORD || "";
const secret = (purpose) =>
  createHash("sha256").update(`${purpose}:${botToken}:${adminPassword}`).digest("hex");

export default {
  // O'zgartirish oson bo'lgan sozlamalar
  brandName: env.BRAND_NAME || "Pizza Uyi",
  cola: { name: "Kola", price: 5000 },
  maxQuantity: 20,
  // Menyudagi tartib. Ro'yxatda yo'q kategoriyalar oxirida turadi
  categoryOrder: [
    "Klassik", "Go'shtli", "Pishloqli", "Tovuqli", "Dengiz taomlari",
    "Gazaklar", "Ichimliklar", "Shirinliklar",
  ],

  // Vercel'dagi Environment Variables orqali keladi
  botToken,
  adminPassword,
  databaseUrl: env.DATABASE_URL_POOLED || env.DATABASE_URL || "",
  migrationUrl: env.DATABASE_URL_UNPOOLED || env.DATABASE_URL || "",
  publicUrl: env.PUBLIC_URL
    ? env.PUBLIC_URL.replace(/\/+$/, "")
    : env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "",
  telegramApiRoot: env.TELEGRAM_API_ROOT || "https://api.telegram.org",
  isVercel: Boolean(env.VERCEL),
  port: Number(env.PORT) || 3000,

  webhookSecret: secret("webhook"),
  sessionSecret: secret("admin-session"),
  sessionHours: 12,
  initDataMaxAgeSeconds: 24 * 60 * 60,
};
