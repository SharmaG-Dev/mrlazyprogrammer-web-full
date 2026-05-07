import { DefaultSession } from "next-auth";
import { Role } from "@prisma/client";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role?: Role | null;
    } & DefaultSession["user"];
  }

  interface User {
    roleId?: string | null;
    role?: Role | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: Role | null;
  }
}
