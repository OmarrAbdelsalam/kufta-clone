import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import Shell from "@/components/Shell";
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <StoreProvider>
          <Shell>{children}</Shell>
        </StoreProvider>
      </body>
    </html>
  );
}
