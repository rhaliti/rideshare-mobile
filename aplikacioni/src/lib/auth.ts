import "server-only";
import { getServerSession, type NextAuthOptions } from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";
export const demoEnabled = process.env.NODE_ENV !== "production" && process.env.DEMO_MODE === "1";
export const githubEnabled = !!(process.env.AUTH_GITHUB_ID && process.env.AUTH_GITHUB_SECRET);
export const authOptions: NextAuthOptions = {
  secret: process.env.AUTH_SECRET || (demoEnabled ? "local-development-only-rideshare-secret" : undefined),
  session: { strategy: "jwt" },
  pages: { signIn: "/hyrja" },
  providers: [
    ...(githubEnabled ? [GitHubProvider({
      clientId: process.env.AUTH_GITHUB_ID!, clientSecret: process.env.AUTH_GITHUB_SECRET!
    })] : []),
    ...(demoEnabled ? [CredentialsProvider({
      name: "Demo lokale",
      credentials: { person: { label: "Përdoruesi", type: "text" } },
      authorize(c) {
        const people: Record<string, string> = { driver: "Dreni", passenger: "Arta", other: "Genti" };
        const person = String(c?.person || "");
        return people[person] ? { id: "demo-"+person, name: people[person] } : null;
      }
    })] : [])
  ],
  callbacks: {
    async jwt({ token, account, user }) {
      if (account?.provider === "github") token.sub = "github:"+account.providerAccountId;
      if (account?.provider === "credentials" && user?.id) token.sub = user.id;
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.sub) session.user.id = token.sub;
      return session;
    }
  }
};
export function auth() { return getServerSession(authOptions); }
