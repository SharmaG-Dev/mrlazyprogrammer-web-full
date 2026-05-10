import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "./lib/prisma";
import { authConfig } from "./auth.config";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  trustHost: true,
  callbacks: {
    ...authConfig.callbacks,
    async signIn({ user, account, profile }) {
      const allowedEmail = "abhisheksharma84457@gmail.com";
      
      console.log("SignIn Attempt:", {
        email: user.email,
        provider: account?.provider,
      });

      if (!user.email || user.email.toLowerCase() !== allowedEmail.toLowerCase()) {
        console.warn(`Unauthorized login attempt from: ${user.email}`);
        return false; // This will show AccessDenied error
      }
      return true;
    },
    async session({ session, token }) {
      if (token.sub && session.user) {
        session.user.id = token.sub;

        const dbUser = await prisma.user.findUnique({
          where: { id: token.sub },
          include: { role: true },
        });

        if (dbUser?.role) {
          session.user.role = dbUser.role;
        }
      }
      return session;
    },
  },
});
