import { Router } from "express";
import * as admin from "../controllers/adminController.js";
import { parseId, requireAdmin } from "../middlewares/auth.middleware.js";

const router = Router();
router.param("id", parseId);

router.post("/login", admin.login);
router.use(requireAdmin);

router.get("/orders", admin.listOrders);
router.patch("/orders/:id", admin.updateOrderStatus);

router.get("/products", admin.listProducts);
router.post("/products", admin.createProduct);
router.put("/products/:id", admin.updateProduct);
router.delete("/products/:id", admin.deleteProduct);

router.get("/bot", admin.getBot);
router.post("/bot", admin.setupBot);

export default router;
