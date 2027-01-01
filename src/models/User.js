import prisma from "../database/connection.js";

const User = {
  findByTelegramId: (telegramId) => prisma.user.findUnique({ where: { telegramId } }),

  // Mijoz bor bo'lsa yangilaydi, bo'lmasa yaratadi
  save: ({ telegramId, name, phone }) =>
    prisma.user.upsert({
      where: { telegramId },
      create: { telegramId, name, phone },
      update: phone ? { name, phone } : {},
    }),
};

export default User;
