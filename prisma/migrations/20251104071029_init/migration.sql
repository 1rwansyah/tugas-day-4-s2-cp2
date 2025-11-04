-- CreateTable
CREATE TABLE "orders" (
    "id" SERIAL NOT NULL,
    "productIds" INTEGER[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "orders_pkey" PRIMARY KEY ("id")
);
