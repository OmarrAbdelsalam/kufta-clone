import type { Metadata, Viewport } from "next";
import "@fontsource/alexandria/arabic-300.css";
import "@fontsource/alexandria/arabic-400.css";
import "@fontsource/alexandria/arabic-500.css";
import "@fontsource/alexandria/arabic-600.css";
import "@fontsource/alexandria/arabic-700.css";
import "@fontsource/alexandria/arabic-800.css";
import "@fontsource/alexandria/latin-400.css";
import "@fontsource/alexandria/latin-600.css";
import "@fontsource/alexandria/latin-700.css";
import "@fontsource/alexandria/latin-800.css";
import BuffaloShell from "@/templates/buffalo/Shell";

export const metadata: Metadata = {
  title: "بافلو برجر",
  description: "اطلب أونلاين من بافلو برجر",
};

export const viewport: Viewport = { themeColor: "#ff6200" };

export default function BuffaloLayout({ children }: { children: React.ReactNode }) {
  return <BuffaloShell>{children}</BuffaloShell>;
}
