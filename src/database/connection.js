import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import config from "../config/default.js";

const adapter = new PrismaPg({
  connectionString: config.databaseUrl,
  max: 3,
  idleTimeoutMillis: 10_000,
  connectionTimeoutMillis: 10_000,
});

const prisma = new PrismaClient({ adapter });

export default prisma;
