import { Request, Response, NextFunction } from "express";
import { prisma } from "../connection/client";

interface StockUpdate {
  productId: number;
  stock: number;
}

export const updateStockBatch = async (req: Request, res: Response, next: NextFunction) => {
  const updates: StockUpdate[] = req.body;

  try {
    if (!Array.isArray(updates) || updates.length === 0) {
      throw { type: "VALIDATION", message: "Invalid updates payload" };
    }

    for (const u of updates) {
      if (u.stock < 0) {
        throw { type: "VALIDATION", message: `Stock for productId ${u.productId} cannot be negative` };
      }
    }

    const updatedProducts = await prisma.$transaction(
      updates.map(u =>
        prisma.product.update({
          where: { id: u.productId },
          data: { stock: u.stock },
        })
      )
    );

    res.status(200).json({ message: "Stock updated successfully", updatedProducts });
  } catch (error: any) {
    if (error.code === "P2025") {
      return next({ type: "NOT_FOUND", message: "One or more products not found" });
    }
    next(error);
  }
};
