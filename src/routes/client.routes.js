import { Router } from "express";
import { createOrder, getMe, getMenu, getMyOrders } from "../controllers/cartController.js";
import { requireTelegram } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/menu", getMenu);
router.get("/me", requireTelegram, getMe);
router.get("/orders", requireTelegram, getMyOrders);
router.post("/orders", requireTelegram, createOrder);

export default router;
