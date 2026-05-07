import { z } from "zod";
import { Permission } from "@prisma/client";

// Contact Schemas
export const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

// Role Schemas
export const roleSchema = z.object({
  name: z.string().min(1, "Role name is required"),
  description: z.string().optional(),
  permissions: z.array(z.nativeEnum(Permission)),
});

export const updateRoleSchema = roleSchema.extend({
  id: z.string().min(1, "Role ID is required"),
});

// Generic ID Schema
export const idSchema = z.object({
  id: z.string().min(1, "ID is required"),
});

// User Schemas
export const assignRoleSchema = z.object({
  userId: z.string().min(1, "User ID is required"),
  roleId: z.string().min(1, "Role ID is required"),
});

// Skill Schemas
export const skillSchema = z.object({
  name: z.string().min(1, "Skill name is required"),
  image: z.string().optional(),
  percentage: z.number().min(0).max(100),
  isVisible: z.boolean().default(true),
});

export const updateSkillSchema = skillSchema.extend({
  id: z.string().min(1, "Skill ID is required"),
});

// Service Schemas
export const serviceSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  icon: z.string().min(1, "Icon is required"),
  isVisible: z.boolean().default(true),
});

export const updateServiceSchema = serviceSchema.extend({
  id: z.string().min(1, "Service ID is required"),
});

// Client Schemas
export const clientSchema = z.object({
  name: z.string().min(1, "Client name is required"),
  company: z.string().optional().nullable(),
  email: z.string().email().optional().nullable(),
  phone: z.string().optional().nullable(),
  website: z.string().url().optional().nullable().or(z.literal("")),
  image: z.string().optional().nullable(),
});

export const updateClientSchema = clientSchema.extend({
  id: z.string().min(1, "Client ID is required"),
});

// Work Schemas
export const workSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  images: z.array(z.string()).min(1, "At least one image is required"),
  serviceId: z.string().min(1, "Service is required"),
  url: z.string().url().optional().nullable().or(z.literal("")),
  githubRepo: z.string().url().optional().nullable().or(z.literal("")),
  clientId: z.string().optional().nullable(),
  skillIds: z.array(z.string()).optional(),
  isVisible: z.boolean().default(true),
});

export const updateWorkSchema = workSchema.extend({
  id: z.string().min(1, "Work ID is required"),
});

// Testimonial Schemas
export const testimonialSchema = z.object({
  message: z.string().min(1, "Message is required"),
  userName: z.string().min(1, "User name is required"),
  profession: z.string().optional().nullable(),
  company: z.string().optional().nullable(),
  image: z.string().optional().nullable(),
  clientId: z.string().optional().nullable(),
  isVisible: z.boolean().default(true),
});

export const updateTestimonialSchema = testimonialSchema.extend({
  id: z.string().min(1, "Testimonial ID is required"),
});
