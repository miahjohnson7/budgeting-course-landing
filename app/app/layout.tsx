
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Budgeting Basics: From Broke to Balanced in 30 Days',
  description: 'Learn budgeting made simple for beginners. Transform your finances in 30 days with practical steps and no fancy jargon. Just $9.99 - start today!',
  keywords: 'budgeting, personal finance, money management, beginner budgeting, financial planning, save money',
  authors: [{ name: 'Budgeting Basics' }],
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body className="bg-stone-50 text-gray-800">
        {children}
      </body>
    </html>
  )
}
