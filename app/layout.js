import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'FitZone Gym - Transform Your Body',
  description: 'Modern fitness center with expert trainers, state-of-the-art equipment, and personalized training programs. Join FitZone and start your transformation today.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  )
}