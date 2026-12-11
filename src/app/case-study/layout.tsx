import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Flux case study: designing a crypto wallet for everyday West African users",
  description:
    "How Flux was designed for people in Nigeria who hold savings in stablecoins, send money home, and move between naira and crypto without fear of losing funds.",
};

export default function CaseStudyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-[#0F172A]">{children}</div>
  );
}
