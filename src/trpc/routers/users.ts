import { router, publicProcedure } from "../init";
import { prisma } from "@/lib/prisma";
import { assignRoleSchema, idSchema } from "@/validators/validation.schema";

export const usersRouter = router({
  getAll: publicProcedure.query(async () => {
    return prisma.user.findMany({
      include: {
        role: true,
      },
      orderBy: { name: "asc" },
    });
  }),
  assignRole: publicProcedure.input(assignRoleSchema).mutation(async ({ input }) => {
    return prisma.user.update({
      where: { id: input.userId },
      data: {
        roleId: input.roleId,
      },
    });
  }),
  delete: publicProcedure.input(idSchema).mutation(async ({ input }) => {
    return prisma.user.delete({
      where: { id: input.id },
    });
  }),
});
