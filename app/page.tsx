"use client";
import Link from "next/link";
import { MusicAnimation } from "./_components/Lottie";

function Page() {
  return (
    <main
      className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center"
      style={{ backgroundColor: "#000000" }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, #000000 85%)",
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      <div className="relative z-10 w-full flex items-center justify-between px-16">
        <div className="flex-1 flex items-center justify-center">
          <MusicAnimation />
        </div>

        <div className="flex-1 flex items-center justify-center">
          <Link
            href="/studio"
            className="group px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300 transform hover:-translate-y-1"
            style={{
              color: "#F7F7F7",
            }}>
            <span className="flex items-center justify-center gap-2 text-3xl">
              Head into Studio
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </span>
          </Link>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          background:
            "linear-gradient(to right, #000000, #333333, #F7F7F7, #333333, #000000)",
        }}
      />
    </main>
  );
}

export default Page;
