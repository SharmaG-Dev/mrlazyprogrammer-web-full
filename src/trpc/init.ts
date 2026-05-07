import { initTRPC } from "@trpc/server";
import superjson from "superjson";

// You can add your context here later if needed (e.g., getting session)
export const createTRPCContext = async (opts: { headers: Headers }) => {
  return {
    ...opts,
  };
};

const t = initTRPC.context<typeof createTRPCContext>().create({
  transformer: superjson,
});

export const router = t.router;
export const publicProcedure = t.procedure;
