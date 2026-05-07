import { router, publicProcedure } from "../init";
import { prisma } from "@/lib/prisma";
import { skillSchema, idSchema, updateSkillSchema } from "@/validators/validation.schema";
import { z } from "zod";

export const skillsRouter = router({
  getAll: publicProcedure.query(async () => {
    return prisma.skill.findMany({
      orderBy: { createdAt: "desc" },
    });
  }),
  getVisible: publicProcedure.query(async () => {
    return prisma.skill.findMany({
      where: { isVisible: true },
      orderBy: { percentage: "desc" },
    });
  }),
  create: publicProcedure.input(skillSchema).mutation(async ({ input }) => {
    return prisma.skill.create({
      data: input,
    });
  }),
  update: publicProcedure.input(updateSkillSchema).mutation(async ({ input }) => {
    const { id, ...data } = input;
    return prisma.skill.update({
      where: { id },
      data,
    });
  }),
  toggleVisibility: publicProcedure
    .input(z.object({ id: z.string(), isVisible: z.boolean() }))
    .mutation(async ({ input }) => {
      return prisma.skill.update({
        where: { id: input.id },
        data: { isVisible: input.isVisible },
      });
    }),
  delete: publicProcedure.input(idSchema).mutation(async ({ input }) => {
    return prisma.skill.delete({
      where: { id: input.id },
    });
  }),
});
