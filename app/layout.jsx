import "./globals.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Nav • Portfolio",
  description: "Graphic, Web, and Game Development portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className + " min-h-screen bg-[radial-gradient(1200px_600px_at_10%_-10%,rgba(255,255,255,0.08),rgba(0,0,0,0)_60%),radial-gradient(800px_400px_at_110%_10%,rgba(0,255,170,0.06),rgba(0,0,0,0)_60%)]"}>
       
        <div className="container mx-auto max-w-6xl px-4">
          <Nav />
          <main className="py-10">{children}</main>
           <Analytics />
          <Footer />
        </div>
      </body>
    </html>
  );
}
