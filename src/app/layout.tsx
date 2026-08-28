import type { Metadata } from "next";
import { Noto_Sans, Source_Serif_4 } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const noto = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-noto",
  display: "swap",
});

const source = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "EPFO | Employees' Provident Fund Organisation",
    template: "%s | EPFO",
  },
  description:
    "Redesigned EPFO portal — unified member login, passbook, claims, KYC, nominations and calculators.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${noto.variable} ${source.variable} font-sans`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
