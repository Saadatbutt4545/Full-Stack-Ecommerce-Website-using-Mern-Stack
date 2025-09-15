import { Router } from "express";
import {
  CreateProduct,
  DeleteProduct,
  FetchAllProducts,
  FetchSingleProduct,
  UpdateProduct,
} from "../../controllers/admin/product.controller.js";

const router = Router();

router.post("/create", CreateProduct);
router.get("/fetch-products", FetchAllProducts);
router.get("/fetch-product/:id", FetchSingleProduct);
router.put("/update/:id", UpdateProduct);
router.delete("/delete/:id", DeleteProduct);

export default router;
