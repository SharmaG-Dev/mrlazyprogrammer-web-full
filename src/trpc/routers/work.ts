import { router, publicProcedure } from "../init";
import { prisma } from "@/lib/prisma";
import { workSchema, updateWorkSchema, idSchema } from "@/validators/validation.schema";
import { z } from "zod";

export const workRouter = router({
  getAll: publicProcedure.query(async () => {
    return prisma.work.findMany({
      include: {
        client: true,
        skills: true,
        service: true,
      },
      orderBy: { createdAt: "desc" },
    });
  }),

  getVisible: publicProcedure.query(async () => {
    return prisma.work.findMany({
      where: { isVisible: true },
      include: {
        client: true,
        skills: true,
        service: true,
      },
      orderBy: { createdAt: "desc" },
    });
  }),

  getById: publicProcedure.input(idSchema).query(async ({ input }) => {
    return prisma.work.findUnique({
      where: { id: input.id },
      include: {
        client: true,
        skills: true,
        service: true,
      },
    });
  }),

  create: publicProcedure.input(workSchema).mutation(async ({ input }) => {
    const { skillIds, ...data } = input;
    return prisma.work.create({
      data: {
        ...data,
        skills: skillIds
          ? {
              connect: skillIds.map((id) => ({ id })),
            }
          : undefined,
      },
    });
  }),

  update: publicProcedure.input(updateWorkSchema).mutation(async ({ input }) => {
    const { id, skillIds, ...data } = input;

    // First disconnect all skills to replace with new ones
    await prisma.work.update({
      where: { id },
      data: {
        skills: {
          set: [],
        },
      },
    });

    return prisma.work.update({
      where: { id },
      data: {
        ...data,
        skills: skillIds
          ? {
              connect: skillIds.map((id) => ({ id })),
            }
          : undefined,
      },
    });
  }),

  delete: publicProcedure.input(idSchema).mutation(async ({ input }) => {
    return prisma.work.delete({
      where: { id: input.id },
    });
  }),

  toggleVisibility: publicProcedure
    .input(z.object({ id: z.string(), isVisible: z.boolean() }))
    .mutation(async ({ input }) => {
      return prisma.work.update({
        where: { id: input.id },
        data: { isVisible: input.isVisible },
      });
    }),
});
