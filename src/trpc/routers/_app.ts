import { router } from "../init";
import { contactRouter } from "./contact";
import { rolesRouter } from "./roles";
import { usersRouter } from "./users";
import { skillsRouter } from "./skills";
import { servicesRouter } from "./services";
import { clientsRouter } from "./clients";
import { workRouter } from "./work";
import { testimonialsRouter } from "./testimonials";
import { blogsRouter } from "./blogs";

export const appRouter = router({
  contact: contactRouter,
  roles: rolesRouter,
  users: usersRouter,
  skills: skillsRouter,
  services: servicesRouter,
  clients: clientsRouter,
  work: workRouter,
  testimonials: testimonialsRouter,
  blogs: blogsRouter,
});

export type AppRouter = typeof appRouter;
