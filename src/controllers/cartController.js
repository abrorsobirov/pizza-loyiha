import config from "../config/default.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import { notifyOrderAccepted } from "./botController.js";

const bad = (res, message) => res.status(400).json({ error: message });

export async function getMenu(req, res) {
  res.json({
    brandName: config.brandName,
    cola: config.cola,
    maxQuantity: config.maxQuantity,
    products: await Product.all(),
  });
}

export async function getMe(req, res) {
  const user = await User.findByTelegramId(req.telegramUser.id);
  res.json({ name: user?.name ?? req.telegramUser.name, phone: user?.phone ?? "" });
}

export async function getMyOrders(req, res) {
  res.json(await Order.byTelegramId(req.telegramUser.id));
}

function parseLocation(input) {
  const address = typeof input?.address === "string" ? input.address.trim().slice(0, 300) : "";
  const { lat, lng } = input ?? {};
  const hasPoint =
    Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
  if (address.length < 5 && !hasPoint) return null;
  return { address, ...(hasPoint && { lat, lng }) };
}

export async function createOrder(req, res) {
  const { items, cola, name, phone, location } = req.body ?? {};

  const cleanName = typeof name === "string" ? name.trim().slice(0, 80) : "";
  if (cleanName.length < 2) return bad(res, "Ismingizni yozing");

  const digits = typeof phone === "string" ? phone.replace(/\D/g, "") : "";
  if (digits.length < 9 || digits.length > 15) return bad(res, "Telefon raqamni to'liq yozing");

  const cleanLocation = parseLocation(location);
  if (!cleanLocation) return bad(res, "Manzilni yozing yoki lokatsiyani yuboring");

  if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
    return bad(res, "Savatcha bo'sh");
  }
  const quantities = new Map();
  for (const item of items) {
    const { productId, quantity } = item ?? {};
    if (!Number.isInteger(productId) || productId < 1 || productId > 2_147_483_647) {
      return bad(res, "Savatchada xato bor");
    }
    const sum = (quantities.get(productId) ?? 0) + quantity;
    if (!Number.isInteger(quantity) || quantity < 1 || sum > config.maxQuantity) {
      return bad(res, `Har bir pizzadan ko'pi bilan ${config.maxQuantity} ta olish mumkin`);
    }
    quantities.set(productId, sum);
  }

  // Narx faqat bazadan olinadi, mijoz yuborgan narxga ishonilmaydi
  const products = await Product.findByIds([...quantities.keys()]);
  if (products.length !== quantities.size) {
    return res.status(409).json({ error: "Ba'zi pizzalar menyudan olib tashlangan", code: "MENU_CHANGED" });
  }
  const lines = products.map((p) => ({
    productId: p.id,
    name: p.name,
    price: p.newPrice,
    quantity: quantities.get(p.id),
  }));
  if (cola === true) {
    lines.push({ productId: null, name: config.cola.name, price: config.cola.price, quantity: 1 });
  }
  const total = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);

  const user = await User.save({
    telegramId: req.telegramUser.id,
    name: cleanName,
    phone: `+${digits}`,
  });
  const order = await Order.create({
    userId: user.id,
    items: lines,
    total,
    location: cleanLocation,
  });
  await notifyOrderAccepted(req.telegramUser.id);

  res.status(201).json({ id: order.id, total });
}
