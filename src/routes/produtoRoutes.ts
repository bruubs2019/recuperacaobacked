import { FastifyInstance } from "fastify";
import { prisma } from "../lib/prisma";

export async function produtoRoutes(app: FastifyInstance) {
  app.post("/produtos", async (req: any) => {
    const { nome, preco } = req.body;

    const produto = await prisma.produto.create({
      data: { nome, preco },
    });

    return produto;
  });

  app.get("/produtos", async () => {
    return prisma.produto.findMany();
  });
}
