import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Udit Sharma — Software Developer",
  description: "Portfolio of Udit Sharma, Software Developer focused on frontend and full-stack web development.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
