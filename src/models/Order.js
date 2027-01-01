import prisma from "../database/connection.js";

const Order = {
  create: (data) => prisma.order.create({ data }),

  latest: (limit = 200) =>
    prisma.order.findMany({
      orderBy: { id: "desc" },
      take: limit,
      include: { user: { select: { name: true, phone: true } } },
    }),

  byTelegramId: (telegramId, limit = 30) =>
    prisma.order.findMany({
      where: { user: { telegramId } },
      orderBy: { id: "desc" },
      take: limit,
    }),

  setStatus: (id, status) => prisma.order.update({ where: { id }, data: { status } }),
};

export default Order;
