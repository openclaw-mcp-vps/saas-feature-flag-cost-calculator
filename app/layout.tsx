import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FlagCost — Calculate the True Cost of Feature Flags",
  description: "Analyze feature flag usage, calculate compute costs of unused flags, find orphaned flags, and estimate cleanup savings for your SaaS engineering team."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="db5d734d-9cbc-4d5d-849d-451c771f4ff6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
