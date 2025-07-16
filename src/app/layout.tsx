import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "../styles/globals.css";
import { siteConfig } from "@/config/site";

const poppins = Poppins({
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light">
      <body className={poppins.className}>
        <main className="h-fit min-h-[70vh] text-poppins bg-background">
          {children}
        </main>
      </body>
    </html>
  );
}
