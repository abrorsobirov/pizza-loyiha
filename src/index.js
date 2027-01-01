import express from "express";
import config from "./config/default.js";
import adminRoutes from "./routes/admin.routes.js";
import botRoutes from "./routes/bot.routes.js";
import clientRoutes from "./routes/client.routes.js";

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "100kb" }));
app.use("/api", (req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});

app.use("/api/bot", botRoutes);
app.use("/api/client", clientRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api", (req, res) => res.status(404).json({ error: "Topilmadi" }));

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.code === "P2025") return res.status(404).json({ error: "Topilmadi" });
  if (error.status >= 400 && error.status < 500) {
    return res.status(error.status).json({ error: "So'rov noto'g'ri" });
  }
  console.error(error);
  res.status(500).json({ error: "Serverda xatolik. Birozdan keyin qayta urinib ko'ring" });
});

// Vercel'da server kerak emas: u api/index.js orqali chaqiriladi
if (!config.isVercel) {
  app.use(express.static("public"));
  app.listen(config.port, () => console.log(`http://localhost:${config.port}`));
}

export default app;
