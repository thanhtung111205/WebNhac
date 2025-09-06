import type { Metadata } from "next";

import "./globals.css";
import { ReactNode } from "react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";





export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <aside className="w-64 bg-white border-r">
            <div className="p-4 font-bold text-lg">MyApp</div>
            <nav className="space-y-2 p-4">
              <Link href="/" className="block px-3 py-2 rounded hover:bg-gray-100">
                Dashboard
              </Link>
              <Link href="/about" className="block px-3 py-2 rounded hover:bg-gray-100">
                About
              </Link>
              <Link href="/contact" className="block px-3 py-2 rounded hover:bg-gray-100">
                Contact
              </Link>
            </nav>
          </aside>

          {/* Main */}
          <div className="flex-1 flex flex-col">
            {/* Header */}
            <header className="h-14 border-b bg-white flex items-center justify-between px-4">
              <div className="font-semibold">Trang chính</div>
              <div className="flex items-center gap-2">
                <div className="justify-end">Tùng</div>
                <Avatar>
                  <AvatarImage src="/AVA1.png" alt="My Avatar" />
                  <AvatarFallback>TT</AvatarFallback>
                </Avatar>
              </div>

            </header>


            {/* Content */}
            <main className="flex-1 p-6">{children}</main>
          </div>
        </div>
      </body>
    </html>
  )
}