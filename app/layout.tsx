import type { Metadata } from "next";
import "./globals.css";
import { BackToTopButton } from "@/components/back-to-top-button";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { pageContainerClass } from "@/components/page-header";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Mini ATS",
  description: "__APP_DESCRIPTION__",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased bg-muted/25">
        <Nav />
        <main
          className={cn(
            pageContainerClass,
            "flex-1 py-6 sm:py-8 lg:py-10"
          )}
        >
          {children}
        </main>
        <Footer />
        <BackToTopButton />
      </body>
    </html>
  );
}
