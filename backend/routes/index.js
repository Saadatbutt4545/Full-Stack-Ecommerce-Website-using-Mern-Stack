import { Router } from "express";
import userRoutes from "./user/index.js";
import adminRoutes from "./admin/index.js";
import productRoutes from "./admin/product.js";

const router = Router();

router.use("/user", userRoutes);
router.use("/admin", adminRoutes);
router.use("/product", productRoutes);

export default router;
