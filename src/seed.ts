import { prisma } from "./connection/client";

async function main() {
  // Hapus semua data lama supaya clean
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.supplier.deleteMany();
  await prisma.user.deleteMany();

  // Tambahkan users
  const users = await prisma.user.createMany({
    data: [
      { name: "Alice", email: "alice@example.com" },
      { name: "Albert", email: "albert@example.com" },
      { name: "Idok", email: "idok@example.com" },
    ],
    skipDuplicates: true,
  });

  // Tambahkan suppliers
  const supA = await prisma.supplier.create({ data: { name: "Supplier A" } });
  const supB = await prisma.supplier.create({ data: { name: "Supplier B" } });

  // Tambahkan products
  const p1 = await prisma.product.create({ data: { name: "Sepatu Nike", price: 100, stock: 10, supplierId: supA.id } });
  const p2 = await prisma.product.create({ data: { name: "Kaos Adidas", price: 50, stock: 20, supplierId: supA.id } });
  const p3 = await prisma.product.create({ data: { name: "Topi Puma", price: 30, stock: 15, supplierId: supB.id } });
  const p4 = await prisma.product.create({ data: { name: "Jaket Reebok", price: 120, stock: 5, supplierId: supB.id } });

  // Tambahkan beberapa orders
  await prisma.order.createMany({
    data: [
      { userId: 1, productId: p1.id, quantity: 2 },
      { userId: 2, productId: p2.id, quantity: 1 },
      { userId: 3, productId: p3.id, quantity: 5 },
    ],
  });

  console.log("✅ Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
