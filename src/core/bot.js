import { Bot } from "grammy";
import config from "../config/default.js";

// Token hali kiritilmagan bo'lsa, sayt ishlayveradi, faqat bot o'chiq turadi
const bot = config.botToken
  ? new Bot(config.botToken, { client: { apiRoot: config.telegramApiRoot } })
  : null;

export default bot;
