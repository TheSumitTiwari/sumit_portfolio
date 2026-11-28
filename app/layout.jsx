import { Hedvig_Letters_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Variable } from "lucide-react";
import Header from "@/components/Header";
import portfolio from "@/config/portfolio";
import PageTransition from "@/components/PageTransition";
import StairTransition from "@/components/StairTransition";

const JetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-jetbarinsMono",
});

export const metadata = {
  title: portfolio.seo.title,
  description: portfolio.seo.description,
};

// Re-generate pages daily so time-based values (e.g. years of experience)
// stay current without a redeploy.
export const revalidate = 86400;

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={JetBrainsMono.variable}>
        <Header />
        <StairTransition />
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
