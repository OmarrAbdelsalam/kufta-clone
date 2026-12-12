import type { Metadata, Viewport } from "next";
import KuftaProvider from "@/components/KuftaProvider";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "علي قديمو",
  description: "Order online directly from Kufta",
  icons: { icon: asset("/favicon.png") },
};

export const viewport: Viewport = {
  themeColor: "#f80404",
  width: "device-width",
  initialScale: 1,
};

export default function KuftaLayout({ children }: { children: React.ReactNode }) {
  return <KuftaProvider>{children}</KuftaProvider>;
}
