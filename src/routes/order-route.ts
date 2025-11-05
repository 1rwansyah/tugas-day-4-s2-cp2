import express from "express";
import { getOrders, addOrder, getOrdersSummary } from "../controllers/order-controller";

const router = express.Router();

router.get("/", getOrders);
router.post("/", addOrder);
router.get("/summary", getOrdersSummary);

export default router;

