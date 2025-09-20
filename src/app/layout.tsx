import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EcoVision",
  description: "Sustainable and modern digital solutions",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-gray-100">
        <header className="bg-gray-900 border-b border-gray-800">
          <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4 text-sm">
            <h1 className="font-bold text-xl text-green-500">EcoVision</h1>
            <div className="flex gap-6">
              <Link href="/" className="hover:text-green-400">Home</Link>
              <Link href="/about" className="hover:text-green-400">About</Link>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
