import type { Metadata } from "next";
import MainLayout from "@/components/layout/main-layout";

export const metadata: Metadata = {
  title: "Become a Provider | Lex Corp Service Hub",
  description: "Join our network of trusted service providers",
};

export default function BecomeProviderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}