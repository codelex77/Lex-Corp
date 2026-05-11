import type { Metadata } from "next";
import MainLayout from "@/components/layout/main-layout";

export const metadata: Metadata = {
  title: "How It Works | Lex Corp Service Hub",
  description: "Learn how Lex Corp Service Hub works",
};

export default function HowItWorksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}