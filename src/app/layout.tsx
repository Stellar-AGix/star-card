import type { Metadata } from 'next'
import './globals.css'
export const metadata: Metadata = { title: 'StarCard – Stellar Gift Cards', description: 'Issue and redeem branded token gift cards' }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet" /></head>
      <body style={{ fontFamily: "'Jost', sans-serif", background: '#1a0a0a', color: '#fdf0e0', margin: 0 }}>{children}</body>
    </html>
  )
}
