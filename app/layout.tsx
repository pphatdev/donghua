import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { AppStateProvider } from "@/components/providers/app-state";
import { SiteHeader } from "@/components/site-header";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Donghua Atlas",
  description: "A modern platform to browse categories, discover top donghua, and share reviews.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${spaceGrotesk.variable} h-full antialiased`}>
      <body className="min-h-full bg-(--bg) text-(--ink)">
        <AppStateProvider>
          <div className="relative flex min-h-full flex-col">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,#fff7ed_0%,transparent_30%),radial-gradient(circle_at_bottom_right,#fef3c7_0%,transparent_32%),linear-gradient(130deg,#fffbeb_0%,#fff7ed_42%,#fffdf7_100%)]" />
            <SiteHeader />
            <div className="flex flex-1 flex-col">{children}</div>
            <footer className="border-t border-black/10 bg-white/70 px-4 py-5 text-center text-sm text-(--ink-soft) sm:px-6">
              Donghua Atlas • Built with Next.js and Tailwind CSS
            </footer>
          </div>
        </AppStateProvider>
      </body>
    </html>
  );
}
