import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'IHT Chat',
  description: 'AI-powered chat with synthesis',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}