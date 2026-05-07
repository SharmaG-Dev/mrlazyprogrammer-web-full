import { router, publicProcedure } from "../init";
import { prisma } from "@/lib/prisma";
import { contactSchema, idSchema } from "@/validators/validation.schema";

export const contactRouter = router({
  getAll: publicProcedure.query(async () => {
    return prisma.contact.findMany({
      orderBy: { createdAt: "desc" },
    });
  }),
  create: publicProcedure.input(contactSchema).mutation(async ({ input }) => {
    return prisma.contact.create({
      data: {
        name: input.name,
        email: input.email,
        subject: input.subject,
        message: input.message,
      },
    });
  }),
  markAsRead: publicProcedure.input(idSchema).mutation(async ({ input }) => {
    return prisma.contact.update({
      where: { id: input.id },
      data: { isRead: true },
    });
  }),
  delete: publicProcedure.input(idSchema).mutation(async ({ input }) => {
    return prisma.contact.delete({
      where: { id: input.id },
    });
  }),
  promoteToClient: publicProcedure.input(idSchema).mutation(async ({ input }) => {
    const contact = await prisma.contact.findUnique({
      where: { id: input.id },
    });

    if (!contact) {
      throw new Error("Contact message not found");
    }

    // Create a new client from contact info
    // We use upsert to avoid unique constraint error on email if already exists
    return prisma.client.upsert({
      where: { email: contact.email },
      update: {
        name: contact.name,
      },
      create: {
        name: contact.name,
        email: contact.email,
      },
    });
  }),
});
