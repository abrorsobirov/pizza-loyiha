import { Router } from "express";
import { webhookCallback } from "grammy";
import config from "../config/default.js";
import { start } from "../controllers/botController.js";
import bot from "../core/bot.js";

const router = Router();

if (bot) {
  bot.command("start", start);
  bot.on("message", start);
  bot.catch((error) => console.error("Bot xatosi:", error));
  router.post("/webhook", webhookCallback(bot, "express", { secretToken: config.webhookSecret }));
}

export default router;
