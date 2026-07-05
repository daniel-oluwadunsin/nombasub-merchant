import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { QueryProvider } from "@/lib/query/query-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nombasub | Recurring billing for Nomba businesses",
  description:
    "A managed subscription engine for recurring billing, tokenized cards, direct debit, invoices, and merchant webhooks on Nomba APIs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <Script id="theme-script" strategy="beforeInteractive">
        {`(() => {
          try {
            const stored = localStorage.getItem("nombasub-theme") || "system";
            const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
            const resolved = stored === "system" ? (systemDark ? "dark" : "light") : stored;
            document.documentElement.classList.toggle("dark", resolved === "dark");
            document.documentElement.dataset.theme = resolved;
          } catch {}
        })();`}
      </Script>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <QueryProvider>
            {children}
            <Toaster />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
