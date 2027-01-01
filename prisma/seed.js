// Baza bo'sh bo'lsa, 4 ta boshlang'ich pizzani qo'shadi
import { pathToFileURL } from "node:url";
import prisma from "../src/database/connection.js";

const pizzas = [
  {
    name: "Margarita",
    imageUrl: "/pizza/margarita.svg",
    description: "Pomidor sousi, motsarella, yangi pomidor, rayhon",
    oldPrice: 65000,
    newPrice: 55000,
    category: "Klassik",
  },
  {
    name: "Peperoni",
    imageUrl: "/pizza/peperoni.svg",
    description: "Pomidor sousi, motsarella, mol go'shtli peperoni, oregano",
    oldPrice: 80000,
    newPrice: 69000,
    category: "Go'shtli",
  },
  {
    name: "Qazi pizza",
    imageUrl: "/pizza/qazi.svg",
    description: "Oq sous, motsarella, qazi, qizil piyoz, ko'katlar",
    oldPrice: 110000,
    newPrice: 95000,
    category: "Go'shtli",
  },
  {
    name: "Pishloqli",
    imageUrl: "/pizza/pishloqli.svg",
    description: "Qaymoqli sous, motsarella, cheddar, parmezan, ko'k pishloq",
    oldPrice: 85000,
    newPrice: 72000,
    category: "Pishloqli",
  },
];

export async function seed() {
  if ((await prisma.product.count()) > 0) return;
  await prisma.product.createMany({ data: pizzas });
  console.log("4 ta pizza bazaga qo'shildi");
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  await seed();
  await prisma.$disconnect();
}
