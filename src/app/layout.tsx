import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ScrollProgressBar } from "@/components/ScrollAnimations";

export const metadata: Metadata = {
  title: "Success Seekers International | M.D. Lakshman Gunathilaka — Training Solution & Consultation",
  description: "Official portal of Success Seekers International — Your Training Solution & Consultation, led by M.D. Lakshman Gunathilaka (M.Ed, PGDC, PGDE, B.A.), Senior Psychological Counselor & National Soft Skills Trainer. Book appointments and generate automated quotations.",
  keywords: [
    "Lakshman Gunathilaka",
    "Psychological Counselor Sri Lanka",
    "Kandy Counselor",
    "Soft Skills Trainer MOE",
    "Leadership Training Sri Lanka",
    "Trauma Counseling",
    "School Prefect Training",
    "MAS Holdings Trainer",
    "National Cadet Corps Counseling"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col bg-[#F8FAFC] text-slate-800" suppressHydrationWarning>
        <ScrollProgressBar />
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
