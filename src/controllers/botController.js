import { InlineKeyboard } from "grammy";
import config from "../config/default.js";
import bot from "../core/bot.js";
import User from "../models/User.js";

const ORDER_ACCEPTED =
  "Buyurtmangiz muvaffaqiyatli qabul qilindi! Kuryerimiz tez orada bog'lanadi 🍕";

export async function start(ctx) {
  const { id, first_name, last_name } = ctx.from;
  try {
    await User.save({
      telegramId: String(id),
      name: [first_name, last_name].filter(Boolean).join(" "),
    });
  } catch (error) {
    console.error("Mijozni saqlab bo'lmadi:", error);
  }
  await ctx.reply(
    `Assalomu alaykum, ${first_name}!\n${config.brandName} botiga xush kelibsiz. Buyurtma berish uchun tugmani bosing.`,
    { reply_markup: new InlineKeyboard().webApp("🍕 Buyurtma berish", config.publicUrl) },
  );
}

export async function notifyOrderAccepted(telegramId) {
  if (!bot) return;
  try {
    await bot.api.sendMessage(telegramId, ORDER_ACCEPTED);
  } catch (error) {
    // Buyurtma bazada bor, xabar ketmasa ham bekor bo'lmaydi
    console.error("Mijozga xabar yuborilmadi:", error.message);
  }
}

// Botni saytga ulaydi: webhook, menyu tugmasi va /start buyrug'i
export async function connectBot() {
  if (!bot) throw new Error("BOT_TOKEN kiritilmagan");
  if (!config.publicUrl.startsWith("https://")) throw new Error("Sayt manzili (https) topilmadi");

  await bot.api.setWebhook(`${config.publicUrl}/api/bot/webhook`, {
    secret_token: config.webhookSecret,
    allowed_updates: ["message"],
  });
  await bot.api.setChatMenuButton({
    menu_button: { type: "web_app", text: "Buyurtma", web_app: { url: config.publicUrl } },
  });
  await bot.api.setMyCommands([{ command: "start", description: "Buyurtma berish" }]);
}

export async function botStatus() {
  if (!bot) return { hasToken: false, connected: false };
  const [me, hook] = await Promise.all([bot.api.getMe(), bot.api.getWebhookInfo()]);
  return {
    hasToken: true,
    username: me.username,
    connected: Boolean(hook.url) && hook.url === `${config.publicUrl}/api/bot/webhook`,
    lastError: hook.last_error_message || null,
  };
}
