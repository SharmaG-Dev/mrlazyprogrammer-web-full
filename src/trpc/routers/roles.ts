import { router, publicProcedure } from "../init";
import { prisma } from "@/lib/prisma";
import { roleSchema, idSchema, updateRoleSchema } from "@/validators/validation.schema";

export const rolesRouter = router({
  getAll: publicProcedure.query(async () => {
    return prisma.role.findMany({
      include: { _count: { select: { users: true } } },
    });
  }),
  create: publicProcedure.input(roleSchema).mutation(async ({ input }) => {
    return prisma.role.create({
      data: {
        name: input.name,
        description: input.description,
        permissions: input.permissions,
      },
    });
  }),
  update: publicProcedure.input(updateRoleSchema).mutation(async ({ input }) => {
    const { id, ...data } = input;
    return prisma.role.update({
      where: { id },
      data,
    });
  }),
  delete: publicProcedure.input(idSchema).mutation(async ({ input }) => {
    return prisma.role.delete({
      where: { id: input.id },
    });
  }),
});
