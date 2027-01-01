// Vercel har deploy'da shu faylni ishga tushiradi
import { execSync } from "node:child_process";
import config from "../src/config/default.js";

const run = (command) => execSync(command, { stdio: "inherit" });

run("npx prisma generate");
run("npm run build -w mini-app");
run("npm run build -w admin-panel");

// Baza va botga faqat asosiy (production) deploy tegadi
const isPreview = process.env.VERCEL && process.env.VERCEL_ENV !== "production";

if (isPreview) {
  console.log("Preview deploy: baza va bot o'zgartirilmadi");
} else if (!config.databaseUrl) {
  console.warn("DIQQAT: baza hali ulanmagan. Vercel > Storage bo'limida baza oching va Redeploy qiling");
} else {
  const { migrate } = await import("../prisma/migrate.js");
  const { seed } = await import("../prisma/seed.js");
  await migrate();
  await seed();
}

if (!isPreview && config.botToken && config.publicUrl) {
  try {
    const { connectBot } = await import("../src/controllers/botController.js");
    await connectBot();
    console.log("Bot ulandi");
  } catch (error) {
    console.warn("DIQQAT: bot ulanmadi. Admin Panel > Bot bo'limidan ulang:", error.message);
  }
}
process.exit(0);
