import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Bookings | Lex Corp Service Hub",
  description: "View and manage your service bookings",
};

export default function BookingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}