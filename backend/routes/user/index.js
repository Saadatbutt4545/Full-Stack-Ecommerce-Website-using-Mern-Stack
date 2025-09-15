import { Router } from "express";
import {
  SignIn,
  SignOut,
  SignUp,
} from "../../controllers/user/auth.controller.js";
import { authorization } from "../../middlewares/authorization.js";

const router = Router();

router.post("/signup", SignUp);
router.post("/signin", SignIn);
router.post("/signout", authorization, SignOut);

export default router;
