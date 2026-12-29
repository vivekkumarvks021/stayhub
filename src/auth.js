import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { findUserById } from "@/server/modules/user/user.repository";
import { ACCOUNT_STATUS } from "@/constants/user.constants";
import { loginSchema } from "@/server/modules/auth/auth.schema";
import { authenticateUser } from "@/server/modules/auth/auth.service";

export const {
  handlers,
  auth,
  signIn,
  signOut,
  unstable_update: updateSession,
} = NextAuth({
  pages: {
    signIn: "/login",
  },

  session: {
    strategy: "jwt",
  },

  providers: [
    Credentials({
      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },

      async authorize(credentials) {
        const result = loginSchema.safeParse(credentials);

        if (!result.success) {
          return null;
        }

        return authenticateUser(result.data);
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user, trigger }) {
      // Initial login
      if (user) {
        token.id = user.id;
        token.platformRole = user.platformRole;
      }

      // Session synchronization
      if (trigger === "update" && token.id) {
        const latestUser = await findUserById(token.id);

        if (!latestUser || latestUser.status !== ACCOUNT_STATUS.ACTIVE) {
          return null;
        }

        token.name = latestUser.name;
        token.email = latestUser.email;
        token.picture = latestUser.image;
        token.platformRole = latestUser.platformRole;
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.platformRole = token.platformRole;
      }

      return session;
    },
  },
});
