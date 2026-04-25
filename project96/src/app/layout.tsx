import './globals.css'
import Link from 'next/link'
import { ReactNode } from 'react'

export const metadata = {
  title: 'TechNova Agency',
  description: 'Professional Tech Agency built with Next.js 15 + Tailwind',
}

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        <header className="bg-white shadow-md sticky top-0 z-50">
          <div className="container mx-auto flex justify-between items-center py-4 px-6">
            <h1 className="text-2xl font-bold text-blue-600">TechNova</h1>
            <nav className="flex gap-6 text-blue-700 font-medium">
              <Link href="/">Home</Link>
              <Link href="/services">Services</Link>
              <Link href="/contact">Contact</Link>
            </nav>
          </div>
        </header>

        <main className="container mx-auto px-6 py-10">{children}</main>

        <footer className="bg-white border-t mt-10 py-6 text-center text-sm text-gray-500">
          © 2025 TechNova Agency. All rights reserved.
        </footer>
      </body>
    </html>
  )
}

export default Layout
