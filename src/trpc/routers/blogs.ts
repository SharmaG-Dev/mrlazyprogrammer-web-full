import { z } from "zod";
import { router, publicProcedure } from "../init";
import { prisma } from "@/lib/prisma";

export const blogsRouter = router({
  getAll: publicProcedure.query(async () => {
    return prisma.blog.findMany({
      include: { service: true, skills: true },
      orderBy: { createdAt: "desc" },
    });
  }),

  getById: publicProcedure.input(z.object({ id: z.string() })).query(async ({ input }) => {
    return prisma.blog.findUnique({
      where: { id: input.id },
      include: { service: true, skills: true },
    });
  }),

  create: publicProcedure
    .input(
      z.object({
        title: z.string().min(1),
        description: z.string().min(1),
        shortDescription: z.string().min(1),
        images: z.array(z.string()),
        serviceId: z.string().optional(),
        skillIds: z.array(z.string()).optional(),
        isVisible: z.boolean().default(true),
      }),
    )
    .mutation(async ({ input }) => {
      const { skillIds, serviceId, ...data } = input;
      return prisma.blog.create({
        data: {
          ...data,
          service: serviceId
            ? {
                connect: { id: serviceId },
              }
            : undefined,
          skills: skillIds
            ? {
                connect: skillIds.map((id) => ({ id })),
              }
            : undefined,
        },
      });
    }),

  update: publicProcedure
    .input(
      z.object({
        id: z.string(),
        title: z.string().min(1),
        description: z.string().min(1),
        shortDescription: z.string().min(1),
        images: z.array(z.string()),
        serviceId: z.string().optional(),
        skillIds: z.array(z.string()).optional(),
        isVisible: z.boolean().default(true),
      }),
    )
    .mutation(async ({ input }) => {
      const { id, skillIds, serviceId, ...data } = input;

      // Reset skills first
      await prisma.blog.update({
        where: { id },
        data: {
          skills: { set: [] },
        },
      });

      return prisma.blog.update({
        where: { id },
        data: {
          ...data,
          service: serviceId
            ? {
                connect: { id: serviceId },
              }
            : undefined,
          skills: skillIds
            ? {
                connect: skillIds.map((id) => ({ id })),
              }
            : undefined,
        },
      });
    }),

  delete: publicProcedure.input(z.object({ id: z.string() })).mutation(async ({ input }) => {
    return prisma.blog.delete({
      where: { id: input.id },
    });
  }),
});
