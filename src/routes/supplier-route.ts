import { Router } from "express";
import { updateStockBatch } from "../controllers/supplier-controller";

const router = Router();
router.put("/stock", updateStockBatch);

export default router;
