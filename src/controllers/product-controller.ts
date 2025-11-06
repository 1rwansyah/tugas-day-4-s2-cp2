import { Request, Response } from "express";
import { prisma } from "../connection/client";

export const getProducts = async (req: Request, res: Response) => {
  const { minPrice, maxPrice, sortBy, order, limit, offset } = req.query;

  const where: any = {};
  if (minPrice || maxPrice) {
    where.price = {};
    if (minPrice) where.price.gte = Number(minPrice);
    if (maxPrice) where.price.lte = Number(maxPrice);
  }

  const orderBy: any =
    sortBy && ["price", "stock", "name"].includes(sortBy as string)
      ? { [sortBy as string]: order === "desc" ? "desc" : "asc" }
      : undefined;

  const take = Number(limit) || 10;
  const skip = Number(offset) || 0;

  try {
    const products = await prisma.product.findMany({
      where,
      orderBy,
      take,
      skip,
      include: { supplier: true },
    });

    res.status(200).json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Failed to fetch products" });
  }
};

export const addProduct = async (req: Request, res: Response) => {
  const { name, price, stock, supplierId }: { name: string; price: number; stock?: number; supplierId: number } = req.body;

  if (!name || price === undefined || !supplierId) {
    return res.status(400).json({ message: "name, price, and supplierId are required" });
  }

  // validasi supplier exist
  const supplier = await prisma.supplier.findUnique({ where: { id: supplierId } });
  if (!supplier) return res.status(404).json({ message: "Supplier not found" });

  try {
    const product = await prisma.product.create({
      data: {
        name,
        price,
        stock: stock || 0,
        supplierId,
      },
      include: { supplier: true },
    });
    res.status(201).json(product);
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({ message: "Failed to create product" });
  }
};


