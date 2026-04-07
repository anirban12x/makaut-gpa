import type { Metadata } from 'next'
import { Space_Grotesk, Inter } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'MAKAUT CGPA Calculator',
  description: 'Credit-weighted CGPA Calculator for MAKAUT B.Tech CSE/IT Students',
  openGraph: {
    title: 'MAKAUT CGPA Calculator',
    description: 'Credit-weighted CGPA Calculator for MAKAUT B.Tech CSE/IT Students',
    type: 'website',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`dark ${spaceGrotesk.variable} ${inter.variable}`}>
      <body className={`${inter.className} min-h-screen relative`}>
        {children}
      </body>
    </html>
  )
}
