import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import "@/styles/globals.css";
import { siteConfig } from "@/config/site";

const raleway = Raleway({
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
    <html lang="en" data-theme="light" className="bg-neutral-400">
      <body className={raleway.className}>
        <main className="h-fit text-poppins">
          {children}
        </main>
      </body>
    </html>
  );
}
