import express from "express";
import dotenv from "dotenv";
import productRoute from "./routes/product-route";
import orderRoute from "./routes/order-route";
import userRoute from "./routes/user-route";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.use("/api/v1/users", userRoute);
app.use("/api/v1/products", productRoute);
app.use("/api/v1/orders", orderRoute);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
