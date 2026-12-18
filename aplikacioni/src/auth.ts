import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import Credentials from "next-auth/providers/credentials";
export const demoEnabled = process.env.NODE_ENV !== "production" && process.env.DEMO_MODE === "1";
export const githubEnabled = !!(process.env.AUTH_GITHUB_ID && process.env.AUTH_GITHUB_SECRET);
export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET || (demoEnabled ? "local-development-only-rideshare-secret" : undefined),
  session: { strategy: "jwt" },
  providers: [
    ...(githubEnabled ? [GitHub] : []),
    ...(demoEnabled ? [Credentials({
      name: "Demo lokale",
      credentials: { person: { label: "Përdoruesi", type: "text" } },
      authorize(c) {
        const people: Record<string, string> = { driver: "Dreni", passenger: "Arta", other: "Genti" };
        const person = String(c.person || "");
        if (!people[person]) return null;
        return { id: "demo-"+person, name: people[person] };
      }
    })] : [])
  ],
  callbacks: {
    jwt({ token, account, user }) {
      if (account?.provider === "github") token.sub = "github:"+account.providerAccountId;
      if (account?.provider === "credentials" && user?.id) token.sub = user.id;
      return token;
    },
    session({ session, token }) {
      if (session.user && token.sub) session.user.id = token.sub;
      return session;
    }
  }
});
