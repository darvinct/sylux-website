import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Luxmas: Sylux Christmas Festival",
  icons: { icon: "/heart.svg" },
  description: "Request lagu dan titip pesan Natal buat seseorang di siaran Luxmas bersama SYLUX."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
