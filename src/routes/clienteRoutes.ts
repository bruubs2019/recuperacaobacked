import { FastifyInstance } from "fastify";
import { prisma } from "../lib/prisma";

export async function clienteRoutes(app: FastifyInstance) {
  app.post("/clientes", async (req: any) => {
    const { nome } = req.body;

    const cliente = await prisma.cliente.create({
      data: { nome },
    });

    return cliente;
  });

  app.get("/clientes", async () => {
    return prisma.cliente.findMany();
  });
}
