import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar"; // Импортируем меню

export const metadata: Metadata = {
  title: "Clicky Builder | Custom Keyboards",
  description: "Build your dream keyboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="pt-16"> {/* Отступ сверху, чтобы меню не перекрывало контент */}
        <Navbar />
        {children}
      </body>
    </html>
  );
}