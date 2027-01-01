import { createHmac, timingSafeEqual } from "node:crypto";
import config from "../config/default.js";

const hmac = (key, data) => createHmac("sha256", key).update(data).digest();

export function safeEqual(a, b) {
  return timingSafeEqual(hmac(config.sessionSecret, a), hmac(config.sessionSecret, b));
}

// ---------- Mijoz: Telegram imzosini tekshirish ----------
function readTelegramUser(initData) {
  if (!config.botToken || !initData) return null;
  const params = new URLSearchParams(initData);
  const hash = params.get("hash") ?? "";
  params.delete("hash");
  const checkString = [...params]
    .map(([key, value]) => `${key}=${value}`)
    .sort()
    .join("\n");
  const expected = hmac(hmac("WebAppData", config.botToken), checkString).toString("hex");
  if (!safeEqual(hash, expected)) return null;

  const age = Date.now() / 1000 - Number(params.get("auth_date"));
  if (!(age < config.initDataMaxAgeSeconds)) return null;

  try {
    const user = JSON.parse(params.get("user"));
    if (!user?.id) return null;
    return {
      id: String(user.id),
      name: [user.first_name, user.last_name].filter(Boolean).join(" "),
    };
  } catch {
    return null;
  }
}

export function requireTelegram(req, res, next) {
  const user = readTelegramUser(req.get("x-telegram-init-data"));
  if (!user) {
    return res.status(401).json({ error: "Ilovani Telegram bot orqali qayta oching" });
  }
  req.telegramUser = user;
  next();
}

// ---------- Admin: kirish sessiyasi ----------
export function createSession() {
  const expires = String(Date.now() + config.sessionHours * 60 * 60 * 1000);
  return `${expires}.${hmac(config.sessionSecret, expires).toString("hex")}`;
}

export function requireAdmin(req, res, next) {
  const [expires = "", signature = ""] = (req.get("authorization") ?? "")
    .replace(/^Bearer /, "")
    .split(".");
  const valid =
    config.adminPassword.length >= 8 &&
    safeEqual(signature, hmac(config.sessionSecret, expires).toString("hex")) &&
    Number(expires) > Date.now();
  if (!valid) return res.status(401).json({ error: "Qaytadan kiring" });
  next();
}

// ---------- Umumiy: :id raqam ekanini tekshirish ----------
export function parseId(req, res, next, value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1 || id > 2_147_483_647) {
    return res.status(404).json({ error: "Topilmadi" });
  }
  req.id = id;
  next();
}
