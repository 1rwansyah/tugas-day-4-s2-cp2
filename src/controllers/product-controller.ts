import { Request, Response } from "express";
import { prisma } from "../connection/client";

// GET all products
export const getProducts = async (req: Request, res: Response) => {
  try {
    const products = await prisma.products.findMany();
    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch products" });
  }
};

// POST new product
export const addProduct = async (req: Request, res: Response) => {
  const { name, price }: { name: string; price: number } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({ message: "name and price are required" });
  }

  try {
    const product = await prisma.products.create({
      data: { name, price },
    });
    res.status(201).json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create product" });
  }
};
