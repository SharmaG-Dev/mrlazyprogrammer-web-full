import { router, publicProcedure } from "../init";
import { prisma } from "@/lib/prisma";
import { serviceSchema, idSchema, updateServiceSchema } from "@/validators/validation.schema";
import { z } from "zod";

export const servicesRouter = router({
  getAll: publicProcedure.query(async () => {
    return prisma.service.findMany({
      orderBy: { createdAt: "desc" },
    });
  }),
  getVisible: publicProcedure.query(async () => {
    return prisma.service.findMany({
      where: { isVisible: true },
      orderBy: { createdAt: "asc" },
    });
  }),
  create: publicProcedure.input(serviceSchema).mutation(async ({ input }) => {
    return prisma.service.create({
      data: input,
    });
  }),
  update: publicProcedure.input(updateServiceSchema).mutation(async ({ input }) => {
    const { id, ...data } = input;
    return prisma.service.update({
      where: { id },
      data,
    });
  }),
  toggleVisibility: publicProcedure
    .input(z.object({ id: z.string(), isVisible: z.boolean() }))
    .mutation(async ({ input }) => {
      return prisma.service.update({
        where: { id: input.id },
        data: { isVisible: input.isVisible },
      });
    }),
  delete: publicProcedure.input(idSchema).mutation(async ({ input }) => {
    return prisma.service.delete({
      where: { id: input.id },
    });
  }),
});
