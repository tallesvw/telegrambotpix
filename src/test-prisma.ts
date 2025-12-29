import "dotenv/config";
import { prisma } from "./prisma/index"; // ajuste o caminho se necessário

async function run() {
  console.log("Testando Prisma...");

  const payments = await prisma.payment.findMany();
  console.log("Pagamentos encontrados:", payments);
}

run();
