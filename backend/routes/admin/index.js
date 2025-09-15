import { Router } from "express";
import { AdminSignIn } from "../../controllers/admin/auth.controller.js";

const router = Router();

router.post("/signin", AdminSignIn);

export default router;
