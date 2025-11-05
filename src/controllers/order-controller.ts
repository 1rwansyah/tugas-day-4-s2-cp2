import { Request, Response } from "express";
import { prisma } from "../connection/client";

// GET all orders
export const getOrders = async (req: Request, res: Response) => {
  try {
    const orders = await prisma.order.findMany({
      include: {
        user: true,
        product: true,
      },
    });

    const ordersWithTotal = orders.map((order) => ({
      ...order,
      total: order.product.price * order.quantity,
    }));

    res.status(200).json(ordersWithTotal);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

// CREATE a new order
export const addOrder = async (req: Request, res: Response) => {
  const { userId, productId, quantity } = req.body;

  if (!userId || !productId || !quantity) {
    return res.status(400).json({
      message: "userId, productId, and quantity are required",
    });
  }

  try {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    const product = await prisma.product.findUnique({ where: { id: productId } });

    if (!user || !product) {
      return res.status(404).json({ message: "User or Product not found" });
    }

    const order = await prisma.order.create({
      data: { userId, productId, quantity },
      include: { user: true, product: true },
    });

    const total = product.price * quantity;

    res.status(201).json({ order, total });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create order" });
  }
};

// GET summary per user with pagination
export const getOrdersSummary = async (req: Request, res: Response) => {
  const { limit, offset } = req.query as { limit?: string; offset?: string };

  const take = limit ? parseInt(limit) : undefined;
  const skip = offset ? parseInt(offset) : undefined;

  try {
    const summary = await prisma.order.groupBy({
      by: ["userId"],
      _sum: { quantity: true },
      orderBy: { userId: "asc" }, // wajib kalau pakai take/skip
      take,
      skip,
    });

    const detailedSummary = await Promise.all(
      summary.map(async (s) => {
        const user = await prisma.user.findUnique({ where: { id: s.userId } });
        const orders = await prisma.order.findMany({
          where: { userId: s.userId },
          include: { product: true },
        });

        const totalPrice = orders.reduce(
          (sum, o) => sum + o.quantity * o.product.price,
          0
        );

        return {
          user,
          totalOrders: s._sum.quantity || 0,
          totalPrice,
        };
      })
    );

    res.status(200).json(detailedSummary);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch orders summary" });
  }
};
