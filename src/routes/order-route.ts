import express from "express";
import { getorders, addorder } from "../controllers/order-controller";

const router = express.Router();

router.get("/", getorders);
router.post("/", addorder);

export default router;
