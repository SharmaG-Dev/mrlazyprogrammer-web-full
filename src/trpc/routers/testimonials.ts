import { router, publicProcedure } from "../init";
import { prisma } from "@/lib/prisma";
import {
  testimonialSchema,
  updateTestimonialSchema,
  idSchema,
} from "@/validators/validation.schema";
import { z } from "zod";

export const testimonialsRouter = router({
  getAll: publicProcedure.query(async () => {
    return prisma.testimonial.findMany({
      include: {
        client: true,
      },
      orderBy: { createdAt: "desc" },
    });
  }),

  getVisible: publicProcedure.query(async () => {
    return prisma.testimonial.findMany({
      where: { isVisible: true },
      include: {
        client: true,
      },
      orderBy: { createdAt: "desc" },
    });
  }),

  create: publicProcedure.input(testimonialSchema).mutation(async ({ input }) => {
    return prisma.testimonial.create({
      data: {
        message: input.message,
        userName: input.userName,
        profession: input.profession,
        company: input.company,
        image: input.image,
        clientId: input.clientId,
        isVisible: input.isVisible,
      },
    });
  }),

  update: publicProcedure.input(updateTestimonialSchema).mutation(async ({ input }) => {
    const { id, ...data } = input;
    return prisma.testimonial.update({
      where: { id },
      data,
    });
  }),

  delete: publicProcedure.input(idSchema).mutation(async ({ input }) => {
    return prisma.testimonial.delete({
      where: { id: input.id },
    });
  }),

  toggleVisibility: publicProcedure
    .input(z.object({ id: z.string(), isVisible: z.boolean() }))
    .mutation(async ({ input }) => {
      return prisma.testimonial.update({
        where: { id: input.id },
        data: { isVisible: input.isVisible },
      });
    }),
});
