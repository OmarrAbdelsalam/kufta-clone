import type { Metadata, Viewport } from "next";
import PapaShell from "@/templates/papajohns/Shell";

export const metadata: Metadata = { title: "بابا جونز مصر", description: "قائمة بابا جونز مصر" };
export const viewport: Viewport = { themeColor: "#a8121a" };

export default function PapaLayout({ children }: { children: React.ReactNode }) {
  return <PapaShell>{children}</PapaShell>;
}
