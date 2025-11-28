import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import "@/styles/globals.css";
import { siteConfig } from "@/config/site";
import { Provider } from "@/components/ui/provider"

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
    <html lang="en" className="dark">
      <body className={raleway.className}>
        <Provider>
          <main className="text-poppins">
            {children}
          </main>
        </Provider>
      </body>
    </html>
  );
}
