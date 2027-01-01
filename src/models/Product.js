import config from "../config/default.js";
import prisma from "../database/connection.js";

const rank = ({ category }) => {
  const index = config.categoryOrder.indexOf(category);
  return index === -1 ? config.categoryOrder.length : index;
};

const Product = {
  all: async () => {
    const products = await prisma.product.findMany({ orderBy: { id: "asc" } });
    return products.sort((a, b) => rank(a) - rank(b));
  },
  findByIds: (ids) => prisma.product.findMany({ where: { id: { in: ids } } }),
  create: (data) => prisma.product.create({ data }),
  update: (id, data) => prisma.product.update({ where: { id }, data }),
  remove: (id) => prisma.product.delete({ where: { id } }),
};

export default Product;
