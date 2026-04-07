import type { Metadata } from "next";
import "./globals.css";
import { TrackProvider } from "./_store/TrackContext";
import { GFS_Didot } from "next/font/google";

export const metadata: Metadata = {
  title: "Bit Flip",
  description: "Generated tracks by you!",
};

const gfsDidot = GFS_Didot({
  weight: "400",
  subsets: ["greek"],
  display: "swap",
  variable: "--font-gfs-didot",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${gfsDidot.variable} ${gfsDidot.className}`}>
      <body className="min-h-full flex flex-col">
        <TrackProvider>{children}</TrackProvider>
      </body>
    </html>
  );
}
