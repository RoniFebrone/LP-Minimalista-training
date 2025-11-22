import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Minimalista - A nova era do design digital',
  description: 'Uma experiência visual minimalista e elegante',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}

