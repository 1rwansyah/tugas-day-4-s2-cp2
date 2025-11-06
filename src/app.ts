import express, { Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
import userRoute from "./routes/user-route";
import productRoute from "./routes/product-route";
import orderRoute from "./routes/order-route";
import supplierRoute from "./routes/supplier-route";

dotenv.config();
const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

// Routes
app.use("/api/v1/users", userRoute);
app.use("/api/v1/products", productRoute);
app.use("/api/v1/orders", orderRoute);
app.use("/api/v1/suppliers", supplierRoute);

// Middleware global untuk Exception Handling
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error("Error:", err);

  if (err.type === "VALIDATION") {
    return res.status(400).json({ error: err.message });
  }

  if (err.type === "NOT_FOUND") {
    return res.status(404).json({ error: err.message });
  }

  // Default Internal Server Error
  res.status(500).json({ error: err.message || "Internal server error" });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
