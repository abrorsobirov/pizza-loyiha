import { setTimeout as sleep } from "node:timers/promises";
import config from "../config/default.js";
import { createSession, safeEqual } from "../middlewares/auth.middleware.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { botStatus, connectBot } from "./botController.js";

export async function login(req, res) {
  if (config.adminPassword.length < 8) {
    return res.status(503).json({
      error: "Vercel sozlamalarida ADMIN_PASSWORD kiritilmagan yoki 8 belgidan qisqa",
    });
  }
  const { password } = req.body ?? {};
  if (typeof password !== "string" || !safeEqual(password, config.adminPassword)) {
    await sleep(1000);
    return res.status(401).json({ error: "Parol noto'g'ri" });
  }
  res.json({ token: createSession() });
}

// ---------- Buyurtmalar ----------
export async function listOrders(req, res) {
  res.json(await Order.latest());
}

export async function updateOrderStatus(req, res) {
  const { status } = req.body ?? {};
  if (!["kutilmoqda", "yetkazildi"].includes(status)) {
    return res.status(400).json({ error: "Holat noto'g'ri" });
  }
  res.json(await Order.setStatus(req.id, status));
}

// ---------- Mahsulotlar ----------
function parseProduct(body) {
  const text = (value, max) => (typeof value === "string" ? value.trim().slice(0, max) : "");
  const price = (value) => (Number.isInteger(value) && value > 0 && value <= 100_000_000 ? value : null);

  const data = {
    name: text(body?.name, 80),
    description: text(body?.description, 500),
    category: text(body?.category, 40),
    imageUrl: text(body?.imageUrl, 1000),
    newPrice: price(body?.newPrice),
    oldPrice: body?.oldPrice == null ? null : price(body.oldPrice),
  };
  if (!data.name) return { error: "Nomini yozing" };
  if (!data.category) return { error: "Kategoriyasini yozing" };
  if (!data.description) return { error: "Tarkibini yozing" };
  if (!/^(https:\/\/|\/(?!\/))\S+$/.test(data.imageUrl)) {
    return { error: "Rasm manzili https:// bilan boshlanishi kerak" };
  }
  if (!data.newPrice) return { error: "Narxini to'g'ri yozing" };
  if (body.oldPrice != null && (!data.oldPrice || data.oldPrice <= data.newPrice)) {
    return { error: "Eski narx yangi narxdan katta bo'lishi kerak" };
  }
  return { data };
}

export async function listProducts(req, res) {
  res.json(await Product.all());
}

export async function createProduct(req, res) {
  const { data, error } = parseProduct(req.body);
  if (error) return res.status(400).json({ error });
  res.status(201).json(await Product.create(data));
}

export async function updateProduct(req, res) {
  const { data, error } = parseProduct(req.body);
  if (error) return res.status(400).json({ error });
  res.json(await Product.update(req.id, data));
}

export async function deleteProduct(req, res) {
  await Product.remove(req.id);
  res.status(204).end();
}

// ---------- Bot ----------
export async function getBot(req, res) {
  res.json(await botStatus());
}

export async function setupBot(req, res) {
  try {
    await connectBot();
  } catch (error) {
    return res.status(502).json({ error: `Bot ulanmadi: ${error.message}` });
  }
  res.json(await botStatus());
}
