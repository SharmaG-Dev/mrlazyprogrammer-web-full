import { router, publicProcedure } from "../init";
import { prisma } from "@/lib/prisma";
import { clientSchema, updateClientSchema, idSchema } from "@/validators/validation.schema";
import { z } from "zod";

export const clientsRouter = router({
  getAll: publicProcedure.query(async () => {
    return prisma.client.findMany({
      include: {
        _count: {
          select: { works: true, testimonials: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  }),

  create: publicProcedure.input(clientSchema).mutation(async ({ input }) => {
    return prisma.client.create({
      data: {
        name: input.name,
        company: input.company,
        email: input.email,
        phone: input.phone,
        website: input.website,
        image: input.image,
      },
    });
  }),

  update: publicProcedure.input(updateClientSchema).mutation(async ({ input }) => {
    const { id, ...data } = input;
    return prisma.client.update({
      where: { id },
      data,
    });
  }),

  delete: publicProcedure.input(idSchema).mutation(async ({ input }) => {
    return prisma.client.delete({
      where: { id: input.id },
    });
  }),

  promoteContact: publicProcedure
    .input(z.object({ contactId: z.string() }))
    .mutation(async ({ input }) => {
      const contact = await prisma.contact.findUnique({
        where: { id: input.contactId },
      });

      if (!contact) throw new Error("Contact not found");

      // Check if client already exists with this email
      const existingClient = await prisma.client.findUnique({
        where: { email: contact.email },
      });

      if (existingClient) {
        return existingClient;
      }

      return prisma.client.create({
        data: {
          name: contact.name,
          email: contact.email,
          // We can't know company/phone from contact form usually,
          // unless we added those fields.
        },
      });
    }),
});
