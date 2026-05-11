import type { NextAuthOptions } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "customer" | "provider" | "admin";
      full_name: string;
      email: string;
    };
  }
  interface User {
    id: string;
    role: "customer" | "provider" | "admin";
    full_name: string;
    email: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: "customer" | "provider" | "admin";
    full_name: string;
  }
}

export { NextAuthOptions };