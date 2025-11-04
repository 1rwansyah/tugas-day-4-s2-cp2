import { Request, Response } from "express";
import { prisma } from "../connection/client";

export const getorders = async (req: Request, res: Response) => {
  try {
    const orders = await prisma.orders.findMany();
    
    // fetch info produk untuk tiap order
    const ordersWithProducts = await Promise.all(
      orders.map(async (order) => {
        const products = await prisma.products.findMany({
          where: { id: { in: order.productIds } }
        });
        const total = products.reduce((sum, p) => sum + p.price, 0);
        return { ...order, products, total };
      })
    );

    res.status(200).json(ordersWithProducts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

export const addorder = async (req: Request, res: Response) => {
  const { productIds } = req.body || {};

  if (!productIds || !Array.isArray(productIds)) {
    return res.status(400).json({ message: "productIds is required and must be an array" });
  }

  try {
    const dbProducts = await prisma.products.findMany({
      where: { id: { in: productIds } }
    });

    if (dbProducts.length === 0) {
      return res.status(404).json({ message: "No matching products found" });
    }

    const total = dbProducts.reduce((sum, p) => sum + p.price, 0);

    const order = await prisma.orders.create({
      data: { productIds },
    });

    res.status(201).json({ order, products: dbProducts, total });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create order" });
  }
};
